// Browser DOM updates and lifecycle for the wireframe's render functions.
export const Fragment = Symbol('fragment')
const Text = Symbol('text')
const Empty = Symbol('empty')
const SVG = 'http://www.w3.org/2000/svg'
const booleanAttributes = new Set([
  'autofocus',
  'disabled',
  'hidden',
  'inert',
  'multiple',
  'readonly',
  'required',
])
const propertyNames = {
  className: 'class',
  htmlFor: 'for',
  tabIndex: 'tabindex',
  readOnly: 'readonly',
  autoFocus: 'autofocus',
  popoverTarget: 'popovertarget',
  strokeWidth: 'stroke-width',
  strokeLinecap: 'stroke-linecap',
  strokeLinejoin: 'stroke-linejoin',
  fillRule: 'fill-rule',
  clipRule: 'clip-rule',
}
let current

export function h(type, props, ...children) {
  return { type, key: props?.key, props: props || {}, children }
}

function hook(init) {
  const { component, index } = current
  current.index += 1
  return (component.hooks[index] ??= init(component.root))
}

export function useRef(value) {
  return hook(() => ({ current: value }))
}

export function useState(initial) {
  const state = hook((root) => {
    const cell = { value: typeof initial === 'function' ? initial() : initial }
    cell.set = (update) => {
      const next = typeof update === 'function' ? update(cell.value) : update
      if (!Object.is(cell.value, next)) {
        cell.value = next
        root.update()
      }
    }
    return cell
  })
  return [state.value, state.set]
}

function effect(callback, deps, timing) {
  const slot = hook(() => ({}))
  if (
    deps &&
    slot.deps?.length === deps.length &&
    deps.every((dep, index) => Object.is(dep, slot.deps[index]))
  )
    return
  slot.deps = deps
  const { component } = current
  component.effects.push([
    timing,
    () => {
      if (component.disposed) return
      slot.cleanup?.()
      slot.cleanup = callback()
    },
  ])
}

export function useEffect(callback, deps) {
  effect(callback, deps, 'effects')
}

export function useLayoutEffect(callback, deps) {
  effect(callback, deps, 'layout')
}

export function useEffectEvent(callback) {
  const slot = hook(() => ({ run: (...args) => slot.callback(...args) }))
  slot.callback = callback
  return slot.run
}

function values(children) {
  return children.flat(Infinity).map((value) => {
    if (value == null || typeof value === 'boolean') return h(Empty)
    if (typeof value === 'object') return value
    return h(Text, { value: String(value) })
  })
}

function domNodes(item) {
  return item.node ? [item.node] : item.children.flatMap(domNodes)
}

function remove(item) {
  item.disposed = true
  for (const hook of item.hooks) hook.cleanup?.()
  for (const child of item.children) remove(child)
  if (item.props.ref?.current === item.node) item.props.ref.current = null
  item.node?.remove()
}

function reconcile(items, children, parent, root, inSvg, placeNodes) {
  const keyed = new Map()
  for (const item of items) {
    if (item.key != null) {
      const bucket = keyed.get(item.key) ?? []
      bucket.push(item)
      keyed.set(item.key, bucket)
    }
  }
  const retained = new Set()
  const next = values(children).map((value, index) => {
    const candidate =
      value.key == null
        ? items[index]
        : keyed
            .get(value.key)
            ?.find((item) => item.type === value.type && !retained.has(item))
    const match =
      candidate?.type === value.type && candidate.key === value.key
        ? candidate
        : null
    if (match) retained.add(match)
    return patch(match, value, parent, root, inSvg)
  })
  for (const item of items) if (!retained.has(item)) remove(item)
  if (placeNodes) {
    let anchor = null
    for (const node of next.flatMap(domNodes).reverse()) {
      if (node.parentNode !== parent || node.nextSibling !== anchor)
        parent.insertBefore(node, anchor)
      anchor = node
    }
  }
  return next
}

function patch(item, value, parent, root, inSvg) {
  const { type, key, props, children } = value
  item ??= {
    type,
    key,
    root,
    node: null,
    props: {},
    hooks: [],
    effects: [],
    children: [],
  }
  if (type === Text) {
    item.node ??= document.createTextNode(props.value)
    if (item.node.data !== props.value) item.node.data = props.value
  } else if (type === Fragment) {
    item.children = reconcile(
      item.children,
      children,
      parent,
      root,
      inSvg,
      false,
    )
  } else if (typeof type === 'function') {
    current = { component: item, index: 0 }
    const rendered = type({
      ...props,
      children: children.length === 1 ? children[0] : children,
    })
    current = null
    item.children = reconcile(
      item.children,
      [rendered],
      parent,
      root,
      inSvg,
      false,
    )
    for (const [timing, run] of item.effects) root[timing].push(run)
    item.effects.length = 0
  } else if (type !== Empty) {
    inSvg ||= type === 'svg'
    item.node ??= inSvg
      ? document.createElementNS(SVG, type)
      : document.createElement(type)
    for (const prop of new Set([
      ...Object.keys(item.props),
      ...Object.keys(props),
    ])) {
      if (prop !== 'value' && !Object.is(item.props[prop], props[prop]))
        setProperty(item.node, prop, props[prop], item.props[prop])
    }
    item.children = reconcile(
      item.children,
      children,
      item.node,
      root,
      inSvg,
      true,
    )
    if ('value' in props && item.node.value !== String(props.value ?? ''))
      item.node.value = props.value ?? ''
  }
  item.props = props
  return item
}

function setProperty(node, name, value, old) {
  if (name === 'key') return
  if (name === 'ref') {
    if (old?.current === node) old.current = null
    if (value) value.current = node
    return
  }
  if (name.startsWith('on')) {
    const event =
      name === 'onFocus'
        ? 'focusin'
        : name === 'onChange' && node.tagName === 'INPUT'
          ? 'input'
          : name.slice(2).toLowerCase()
    if (old) node.removeEventListener(event, old)
    if (value) node.addEventListener(event, value)
    return
  }
  if (name === 'style') {
    for (const property of new Set([
      ...Object.keys(old ?? {}),
      ...Object.keys(value ?? {}),
    ])) {
      const next = value?.[property] ?? ''
      if (property.startsWith('--')) node.style.setProperty(property, next)
      else
        node.style[property] =
          typeof next === 'number' &&
          ['width', 'height', 'top', 'left'].includes(property)
            ? next + 'px'
            : next
    }
    return
  }
  const attribute = propertyNames[name] ?? name
  if (value == null || (value === false && booleanAttributes.has(attribute)))
    node.removeAttribute(attribute)
  else
    node.setAttribute(
      attribute,
      booleanAttributes.has(attribute) ? '' : String(value),
    )
}

export function mount(container, Component) {
  let items = []
  let pending = false
  const root = {
    layout: [],
    effects: [],
    update() {
      if (pending) return
      pending = true
      queueMicrotask(render)
    },
  }
  function render() {
    pending = false
    items = reconcile(items, [h(Component)], container, root, false, true)
    for (const run of root.layout.splice(0)) run()
    for (const run of root.effects.splice(0)) run()
  }
  render()
}
