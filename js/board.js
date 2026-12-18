import {
  h,
  Fragment,
  mount,
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
} from './dom.js'
import TvHome, { homeRows } from './TvHome.js'
import MobileHome, {
  MobileSports,
  MobileLeagueDetail,
  MobileTeamDetail,
  MobileMatchDetail,
  mobileRows,
} from './MobileHome.js'
import SportsMain, {
  LeagueDetail,
  TeamDetail,
  MatchSchedule,
  SportsRailComparison,
  getSportsLeague,
  getSportsTeam,
} from './SportsMain.js'
import MatchDetail from './MatchDetail.js'
const icons = {
  play: 'M8 5l12 7-12 7z',
  tv: 'M3 4h18v13H3z M8 21h8 M12 17v4',
  phone: 'M7 2h10v20H7z M11 18h2',
  cart: 'M2 3h3l3 12h11l3-9H6 M9 20h.01 M18 20h.01',
  bolt: 'M13 2L4 14h7l-1 8 10-12h-8z',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  reset: 'M4 10a8 8 0 1 1 1 7 M4 4v6h6',
  expand: 'M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6',
  keyboard: 'M2 5h20v14H2z M5 9h2m2 0h2m2 0h2m2 0h2M5 13h2m2 2h6m2-2h2',
  check: 'm5 12 4 4L19 6',
  layers: 'm12 3 9 5-9 5-9-5z m-9 9 9 5 9-5m-18 4 9 5 9-5',
}
function Icon({ name, size = 18 }) {
  return h(
    'svg',
    {
      'aria-hidden': 'true',
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: '1.7',
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
    },
    h('path', { d: icons[name] }),
  )
}
function HotDealsList({ primaryRef, onBack, isTV }) {
  const categories = ['Package', 'Offer', 'Points']
  const [selected, setSelected] = useState('Package')
  return h(
    'section',
    {
      className:
        'package-list hot-deals-list' + (isTV ? '' : ' mobile-hot-deals-list'),
      'aria-label': 'Hot Deals',
    },
    h(
      'header',
      { className: 'package-list-header' },
      h(
        'button',
        {
          type: 'button',
          className: 'package-bundle-filter',
          'data-remote': 'deals-back',
          'data-right': 'deals-' + selected,
          onClick: onBack,
          'aria-label': 'Back',
        },
        isTV ? '‹ Back' : '‹',
      ),
      !isTV && h('h1', null, 'Hot Deals'),
      h(
        'div',
        {
          className: 'package-list-filters',
          role: 'group',
          'aria-label': 'Deal type',
        },
        categories.map((category, index) =>
          h(
            'button',
            {
              type: 'button',
              key: category,
              ref: index === 0 ? primaryRef : void 0,
              'aria-pressed': selected === category,
              'data-remote': 'deals-' + category,
              'data-left': index
                ? 'deals-' + categories[index - 1]
                : 'deals-back',
              'data-right':
                index < categories.length - 1
                  ? 'deals-' + categories[index + 1]
                  : void 0,
              onClick: () => setSelected(category),
            },
            category,
          ),
        ),
      ),
    ),
  )
}
const devices = {
  TV: { width: 1920, height: 1080, icon: 'tv' },
  Mobile: { width: 375, height: 812, icon: 'phone' },
}
const titles = {
  home: 'Home',
  'sports-main': 'Sports Main',
  'league-detail': 'League Detail',
  'team-detail': 'Team Detail',
  'match-detail': 'Match Detail',
  'match-schedule': 'Match Schedule',
  'hot-deals': 'Hot Deals',
}
const screens = {
  TV: [
    TvHome,
    SportsMain,
    LeagueDetail,
    TeamDetail,
    MatchDetail,
    MatchSchedule,
    HotDealsList,
  ],
  Mobile: [
    MobileHome,
    MobileSports,
    MobileLeagueDetail,
    MobileTeamDetail,
    MobileMatchDetail,
    MatchSchedule,
    HotDealsList,
  ],
}
const screenIds = Object.keys(titles)
const stepsFor = (flow, mobile) =>
  flow === 'home'
    ? ['home', 'hot-deals']
    : [
        'sports-main',
        'league-detail',
        'team-detail',
        'match-detail',
        ...(mobile
          ? ['hot-deals', 'match-schedule']
          : ['match-schedule', 'hot-deals']),
      ]
const initialParams = new URLSearchParams(location.search)
const initialDevice = initialParams.get('device') === 'mobile' ? 'Mobile' : 'TV'
const initialFlow = initialParams.get('flow') === 'sports' ? 'sports' : 'home'
const initialSteps = stepsFor(initialFlow, initialDevice === 'Mobile')
function Prototype({ Screen, screen, device, onBack, stageRef, purchase }) {
  const primary = useRef(null)
  const canvas = useRef(null)
  const deviceRef = useRef(null)
  const restoreFocus = useRef(false)
  const [scale, setScale] = useState(1)
  const [landscape, setLandscape] = useState(false)
  const { width, height } =
    landscape && device === 'Mobile'
      ? { width: 812, height: 375 }
      : devices[device]
  const isTV = device === 'TV'
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setScale(entry.contentRect.width / width),
    )
    observer.observe(canvas.current)
    return () => observer.disconnect()
  }, [width])
  useLayoutEffect(() => {
    if (
      isTV &&
      (purchase.returnPosition ||
        restoreFocus.current ||
        Screen ||
        stageRef.current?.contains(document.activeElement))
    ) {
      const position = purchase.returnPosition
      const preferred = [
        ...deviceRef.current.querySelectorAll(
          '[data-remote], [data-return-focus]',
        ),
      ].find(
        (button) =>
          (button.dataset.returnFocus ?? button.dataset.remote) ===
          (position?.id ?? restoreFocus.current),
      )
      const track = preferred?.closest('.sports-track')
      if (track && position?.trackLeft != null)
        track.scrollLeft = position.trackLeft
      const target = preferred ?? primary.current
      target?.focus({ preventScroll: true })
    }
    restoreFocus.current = false
  }, [screen, isTV, stageRef, purchase.returnPosition])
  function goBack() {
    onBack()
  }
  const handleRemote = useEffectEvent((event) => {
    if (
      !isTV ||
      event.defaultPrevented ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    )
      return
    const active = document.activeElement
    if (
      active.matches('input, select, textarea, [contenteditable=true]') ||
      active.closest('#sports-settings')
    )
      return
    const inPreview = deviceRef.current.contains(active)
    const key =
      {
        Numpad2: 'ArrowDown',
        Numpad4: 'ArrowLeft',
        Numpad6: 'ArrowRight',
        Numpad8: 'ArrowUp',
        Numpad5: 'Select',
        NumpadEnter: 'Select',
      }[event.code] ?? event.key
    if (
      key === 'Select' ||
      (key === 'Enter' &&
        (active === document.body ||
          (inPreview && active.matches('button:not(:disabled)'))))
    ) {
      event.preventDefault()
      const button = inPreview ? active : primary.current
      button?.focus({ preventScroll: true })
      button?.click()
      return
    }
    if (key === 'Escape') {
      if (document.fullscreenElement) return
      event.preventDefault()
      goBack()
      return
    }
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(key))
      return
    event.preventDefault()
    const buttons = [
      ...deviceRef.current.querySelectorAll('button:not(:disabled)'),
    ].filter((button) => !button.closest('[inert]'))
    const current = buttons.indexOf(document.activeElement)
    if (active.dataset.remote) {
      const destination = active.dataset[key.slice(5).toLowerCase()]
      buttons
        .find((button) => button.dataset.remote === destination && destination)
        ?.focus({ preventScroll: true })
      return
    }
    const direction = ['ArrowLeft', 'ArrowUp'].includes(key) ? -1 : 1
    const next =
      current < 0
        ? (primary.current ?? buttons[0])
        : buttons[(current + direction + buttons.length) % buttons.length]
    next?.focus({ preventScroll: true })
  })
  useEffect(() => {
    function onKeyDown(event) {
      handleRemote(event)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])
  return h(
    'div',
    {
      className:
        'device ' +
        (isTV ? 'television' : landscape ? 'phone phone-landscape' : 'phone'),
      ref: deviceRef,
    },
    h(
      'div',
      {
        className: 'device-window',
        ref: canvas,
        style: { aspectRatio: width + ' / ' + height },
      },
      h(
        'div',
        {
          className:
            'prototype ' + (isTV ? 'prototype-tv' : 'prototype-mobile'),
          style: { width, height, transform: 'scale(' + scale + ')' },
        },
        h(Screen, {
          key: screen,
          isTV,
          primaryRef: primary,
          onBack: goBack,
          onLandscapeChange: setLandscape,
          ...purchase,
        }),
      ),
    ),
  )
}
function Board() {
  const [device, setDevice] = useState(initialDevice)
  const [flow, setFlow] = useState(initialFlow)
  const [screen, setScreen] = useState(
    initialSteps.includes(initialParams.get('screen'))
      ? initialParams.get('screen')
      : initialSteps[0],
  )
  const [league, setLeague] = useState(
    () => getSportsLeague(initialParams.get('league')).id,
  )
  const [team, setTeam] = useState(
    () => getSportsTeam(initialParams.get('team')).id,
  )
  const [match, setMatch] = useState(null)
  const [offerClaimed, setOfferClaimed] = useState(false)
  const [returnPosition, setReturnPosition] = useState(null)
  const [revision, setRevision] = useState(0)
  const [sportsVersion, setSportsVersion] = useState('A')
  const [showMatchSchedule, setShowMatchSchedule] = useState(false)
  const [showLeagueLive, setShowLeagueLive] = useState(false)
  const [showIA, setShowIA] = useState(false)
  const [share, setShare] = useState(null)
  const [copyStatus, setCopyStatus] = useState('')
  const [fullscreen, setFullscreen] = useState(false)
  const stage = useRef(null)
  const history = useRef([])
  const mobile = device === 'Mobile'
  const spec = devices[device]
  const steps = stepsFor(flow, mobile)
  const flowTitle = flow === 'home' ? 'Home' : 'Sports'
  const Screen = screens[device][screenIds.indexOf(screen)]
  function previewLink(destination = null) {
    const url = new URL(location.href)
    url.searchParams.set('view', 'wireframe')
    url.searchParams.set('device', device.toLowerCase())
    url.searchParams.set('flow', flow)
    if (destination) url.searchParams.set('screen', destination)
    else url.searchParams.delete('screen')
    if (['league-detail', 'team-detail'].includes(destination))
      url.searchParams.set('league', league)
    else url.searchParams.delete('league')
    if (destination === 'team-detail') url.searchParams.set('team', team)
    else url.searchParams.delete('team')
    return url
  }
  useEffect(() => {
    window.history.replaceState(window.history.state, '', previewLink(screen))
    setCopyStatus('')
  }, [device, flow, screen, league, team])
  useEffect(() => {
    function syncFullscreen() {
      setFullscreen(document.fullscreenElement === stage.current)
    }
    document.addEventListener('fullscreenchange', syncFullscreen)
    return () =>
      document.removeEventListener('fullscreenchange', syncFullscreen)
  }, [])
  function selectScreen(next) {
    history.current = []
    setReturnPosition(null)
    setScreen(next)
    setRevision((value) => value + 1)
  }
  function reset(nextFlow = flow) {
    setFlow(nextFlow)
    setMatch(null)
    setLeague(getSportsLeague().id)
    setTeam(getSportsTeam().id)
    selectScreen(stepsFor(nextFlow, mobile)[0])
  }
  function openFromRail(
    destination,
    nextFlow = flow,
    active = document.activeElement,
  ) {
    const sportsPage = active?.closest('[data-ad-after]')
    const mobileTrack = active?.closest('.mobile-home-track')
    history.current.push({
      destination,
      source: screen,
      flow,
      league,
      team,
      match,
      id: active?.dataset.remote,
      adSeen: sportsPage?.dataset.adSeen === 'true',
      adAfter: sportsPage ? Number(sportsPage.dataset.adAfter) : void 0,
      trackLeft: active?.closest('.sports-track, .mobile-home-track')
        ?.scrollLeft,
      feedTop: active?.closest('.mobile-home-feed')?.scrollTop,
      mobileRail: active?.closest('[data-mobile-rail]')?.dataset.mobileRail,
      mobileCard: mobileTrack
        ? Array.from(mobileTrack.children).indexOf(active)
        : void 0,
      sport: stage.current?.querySelector('[data-sport][aria-pressed="true"]')
        ?.dataset.sport,
    })
    setReturnPosition(null)
    setFlow(nextFlow)
    setScreen(destination)
    if (destination === screen) setRevision((value) => value + 1)
  }
  function back() {
    const origin = history.current.at(-1)
    if (origin?.destination === screen) {
      history.current.pop()
      setReturnPosition(origin)
      setLeague(origin.league)
      setTeam(origin.team)
      setMatch(origin.match)
      setFlow(origin.flow)
      setScreen(origin.source)
      if (origin.source === screen) setRevision((value) => value + 1)
      return
    }
    if (screen === 'sports-main') reset('home')
    else if (screen === 'team-detail') selectScreen('league-detail')
    else if (screen !== 'home') selectScreen(steps[0])
  }
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(
        previewLink(share === 'screen' ? screen : null).href,
      )
      setCopyStatus('Link copied')
    } catch {
      setCopyStatus('Select the link to copy it manually')
    }
  }
  const purchase = {
    league,
    team,
    match,
    sportsVersion,
    showMatchSchedule,
    showLeagueLive,
    offerClaimed,
    returnPosition: returnPosition?.source === screen ? returnPosition : null,
    onClaimOffer: () => setOfferClaimed(true),
    onOpenHome: () => (mobile ? reset('home') : openFromRail('home', 'home')),
    onOpenSports: () =>
      mobile ? reset('sports') : openFromRail('sports-main', 'sports'),
    onOpenDealsList: () => openFromRail('hot-deals'),
    onOpenMobilePlayerPackages: (button) =>
      openFromRail('hot-deals', 'sports', button),
    onOpenMobileDeals: (button) => openFromRail('hot-deals', flow, button),
    onOpenMobilePackages: (event) =>
      openFromRail('hot-deals', flow, event.currentTarget),
    onOpenMatchSchedule: (button) =>
      openFromRail('match-schedule', 'sports', button),
    onOpenLeague: (id, button) => {
      openFromRail('league-detail', 'sports', button)
      setLeague(id)
    },
    onOpenTeam: (title, leagueId, button) => {
      openFromRail('team-detail', 'sports', button)
      setLeague(leagueId)
      setTeam(getSportsTeam(title).id)
    },
    onOpenMatch: (item, button) => {
      if (
        screen === 'match-detail' &&
        match?.title === item.title &&
        match?.league === item.league &&
        match?.format === item.format &&
        match?.time === item.time &&
        item.time !== 'Live now'
      )
        return
      openFromRail('match-detail', 'sports', button)
      setMatch({ ...item, openLive: !item.format && item.time === 'Live now' })
    },
  }
  return h(
    Fragment,
    null,
    h(
      'header',
      { className: 'topbar' },
      h(
        'div',
        { className: 'brand' },
        h('span', null, h(Icon, { name: 'play', size: 19 })),
        ' PLAY Studio',
      ),
      h('div', { className: 'top-divider' }),
      h('span', { className: 'top-label' }, 'Prototype workspace'),
      h('span', { className: 'mock' }, h('i', null), ' Mock mode'),
    ),
    h(
      'main',
      null,
      h(
        'div',
        { className: 'intro' },
        h(
          'div',
          null,
          h('h1', null, 'TV & Mobile Wireframes'),
          h('p', null, 'Explore the Home and Sports wireframes.'),
        ),
        h(
          'div',
          {
            className: 'device-switch',
            role: 'group',
            'aria-label': 'Device preview',
          },
          Object.entries(devices).map(([name, data]) =>
            h(
              'button',
              {
                key: name,
                'aria-pressed': device === name,
                onClick: () => {
                  if (device !== name) {
                    setDevice(name)
                    reset()
                  }
                },
              },
              h(Icon, { name: data.icon }),
              name,
            ),
          ),
        ),
      ),
      h(
        'div',
        { className: 'workspace' },
        h(
          'aside',
          { className: 'sidebar', 'aria-label': 'Flow browser' },
          h('h2', null, h(Icon, { name: 'layers' }), ' Flows'),
          h(
            'div',
            { className: 'flow-list' },
            [
              ['home', 'Home', 'tv'],
              ['sports', 'Sports', 'play'],
            ].map(([id, label, icon]) =>
              h(
                'button',
                {
                  key: id,
                  className: 'flow',
                  'aria-pressed': flow === id,
                  onClick: () => reset(id),
                },
                h('span', { className: 'flow-icon' }, h(Icon, { name: icon })),
                h(
                  'span',
                  null,
                  h('strong', null, label),
                  h('small', null, stepsFor(id, mobile).length, ' screens'),
                ),
              ),
            ),
          ),
          h(
            'div',
            { className: 'screen-list' },
            h('h3', null, 'Screens'),
            steps.map((id, index) =>
              h(
                'button',
                {
                  key: id,
                  'aria-current': screen === id ? 'step' : void 0,
                  onClick: () => selectScreen(id),
                },
                h('span', null, String(index + 1).padStart(2, '0')),
                titles[id],
              ),
            ),
          ),
        ),
        h(
          'section',
          { className: 'preview', 'aria-label': 'Live prototype' },
          h(
            'div',
            { className: 'preview-header' },
            h(
              'div',
              null,
              h('h2', null, titles[screen]),
              h(
                'p',
                null,
                flowTitle,
                ' ',
                h('span', null, ' / '),
                ' Step ',
                steps.indexOf(screen) + 1,
                ' of ',
                steps.length,
              ),
            ),
            h(
              'div',
              { className: 'preview-actions' },
              h(
                'button',
                {
                  className: 'outline',
                  'aria-expanded': showIA,
                  'aria-controls': 'sports-ia',
                  onClick: () => setShowIA((value) => !value),
                },
                'IA',
              ),
              !mobile &&
                screen === 'sports-main' &&
                h(
                  'select',
                  {
                    className: 'outline',
                    'aria-label': 'Sports Main version',
                    value: sportsVersion,
                    onChange: (event) => {
                      setSportsVersion(event.target.value)
                      setReturnPosition(null)
                      setRevision((value) => value + 1)
                    },
                  },
                  h('option', { value: 'A' }, 'A · Banner first'),
                  h('option', { value: 'B' }, 'B · Live first'),
                  h('option', { value: 'C' }, 'C · Category first'),
                ),
              screen === 'sports-main' &&
                h(
                  Fragment,
                  null,
                  h(
                    'button',
                    {
                      className: 'outline sports-settings-trigger',
                      popoverTarget: 'sports-settings',
                    },
                    'Settings',
                  ),
                  h(
                    'div',
                    {
                      id: 'sports-settings',
                      popover: 'auto',
                      role: 'group',
                      'aria-label': 'Sports settings',
                    },
                    [
                      [
                        showMatchSchedule,
                        setShowMatchSchedule,
                        'Match Schedule',
                      ],
                      [showLeagueLive, setShowLeagueLive, 'League LIVE'],
                    ].map(([enabled, change, label]) =>
                      h(
                        'button',
                        {
                          key: label,
                          className: 'outline schedule-toggle',
                          role: 'switch',
                          'aria-checked': enabled,
                          autoFocus: label === 'Match Schedule',
                          onClick: () => change((value) => !value),
                        },
                        label,
                        ' ',
                        h('span', {
                          className: 'schedule-toggle-track',
                          'aria-hidden': 'true',
                        }),
                        h(
                          'span',
                          {
                            className: 'schedule-toggle-status',
                            'aria-hidden': 'true',
                          },
                          enabled ? 'On' : 'Off',
                        ),
                      ),
                    ),
                  ),
                ),
              h(
                'button',
                {
                  className: 'outline',
                  'aria-expanded': share !== null,
                  'aria-controls': 'share-panel',
                  onClick: () => {
                    setShare(share ? null : 'screen')
                    setCopyStatus('')
                  },
                },
                'Share',
              ),
              h(
                'button',
                {
                  className: 'outline',
                  onClick: () => {
                    setOfferClaimed(false)
                    reset()
                  },
                },
                h(Icon, { name: 'reset', size: 16 }),
                ' Reset flow',
              ),
            ),
          ),
          share &&
            h(
              'div',
              { className: 'share-panel', id: 'share-panel' },
              h(
                'label',
                null,
                'Link to ',
                h(
                  'select',
                  {
                    value: share,
                    onChange: (event) => {
                      setShare(event.target.value)
                      setCopyStatus('')
                    },
                  },
                  h('option', { value: 'screen' }, 'Current screen'),
                  h('option', { value: 'flow' }, 'Start of flow'),
                ),
              ),
              h('input', {
                'aria-label': 'Preview link',
                readOnly: true,
                value: previewLink(share === 'screen' ? screen : null).href,
                onFocus: (event) => event.target.select(),
              }),
              h(
                'button',
                { className: 'outline', onClick: copyLink },
                'Copy link',
              ),
              h('span', { role: 'status' }, copyStatus),
            ),
          showIA &&
            h(SportsRailComparison, {
              key: sportsVersion,
              sportsVersion,
              league,
              team,
              mobile,
              showMatchSchedule,
              homeRailTitles: (mobile ? mobileRows : homeRows).map(
                (row) => row.title,
              ),
            }),
          h(
            'div',
            { className: 'stage', ref: stage },
            h(
              'div',
              { className: 'stage-toolbar' },
              h('span', null, h('i', null), ' Live preview'),
              h(
                'button',
                {
                  className: 'fullscreen',
                  'aria-label': fullscreen
                    ? 'Exit fullscreen'
                    : 'Enter fullscreen',
                  title: fullscreen ? 'Exit fullscreen' : 'Enter fullscreen',
                  onClick: () =>
                    fullscreen
                      ? document.exitFullscreen()
                      : stage.current.requestFullscreen(),
                },
                h(Icon, { name: 'expand', size: 16 }),
              ),
            ),
            h(Prototype, {
              key: revision,
              Screen,
              device,
              screen,
              onBack: back,
              stageRef: stage,
              purchase,
            }),
          ),
          h(
            'div',
            { className: 'preview-footer' },
            h(
              'span',
              null,
              h(Icon, { name: spec.icon, size: 16 }),
              ' ',
              device,
              ' ',
              h('b', null, '·'),
              ' ',
              spec.width,
              ' × ',
              spec.height,
            ),
            mobile
              ? h('span', null, 'Tap or click to interact')
              : h(
                  'span',
                  { className: 'keyboard' },
                  h(Icon, { name: 'keyboard', size: 17 }),
                  ' ',
                  h('kbd', null, '↑ ↓ ← →'),
                  ' or ',
                  h('kbd', null, '8 2 4 6'),
                  ' Move ',
                  h('kbd', null, 'Enter / 5'),
                  ' Select ',
                  h('kbd', null, 'Esc'),
                  ' Back',
                ),
          ),
        ),
      ),
    ),
  )
}
mount(document.getElementById('root'), Board)
