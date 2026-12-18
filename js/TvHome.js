import {
  h,
  Fragment,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from './dom.js'
import { CheckoutModal } from './Checkout.js'
import {
  ChampionsRail,
  FixturePreview,
  hotDealsItems,
  HotDealsRail,
  PackageOfferFlow,
  packages,
  TvGuideRail,
  tvGuide,
  tvGuidePrograms,
  getSportsLeague,
  leagueFixtures,
  leagues,
  LogoCard,
  Pagination,
  ProjectedRail,
  SportsImage,
} from './SportsMain.js'
const homeIcon = new URL('../assets/home/home.svg', import.meta.url).href
const guideIcon = new URL('../assets/home/guide.svg', import.meta.url).href
const sportsIcon = new URL('../assets/home/sports.svg', import.meta.url).href
const settingsIcon = new URL('../assets/home/settings.svg', import.meta.url)
  .href
const playIcon = new URL('../assets/home/play.svg', import.meta.url).href
const navigation = [
  ['Search'],
  ['Home', homeIcon],
  ['TV Guide', guideIcon],
  ['Sports', sportsIcon],
  ['Movies'],
  ['News'],
  ['Settings', settingsIcon],
]
const matches = [
  'Chelsea vs Tottenham Hotspur',
  'Songkhla FC vs Pattani FC',
  'Italy vs Germany',
  'Liverpool vs Arsenal',
  'Liverpool vs Burnley',
]
const uefaMatches = leagueFixtures(getSportsLeague('champions'))
const demoReminders = [
  'เช้านี้...ที่หมอชิต',
  'EPL 2025/26 Season',
  'Born Pink World Tour: Singapore',
  'Even if this love disappears tonight',
  'Champagne Problem',
]
const homeSlides = [
  { title: packages[0].title + ' free 3 months', offer: true },
  { title: 'GODZILLAxKONG : The New Empire' },
  ...[...matches, ...demoReminders.slice(0, 4)].map((title) => ({ title })),
]
const placeholders = (label, count = 8) =>
  Array.from({ length: count }, (_, index) => label + ' ' + (index + 1))
export const homeRows = [
  {
    title: 'หมวดหมู่',
    kind: 'category',
    items: ['ช่องทีวี', 'กีฬา', 'หนัง & ซีรีส์', 'ข่าว'],
  },
  {
    title: 'แอป',
    kind: 'apps',
    items: [
      'Netflix',
      'HBO Max',
      'Disney+HS',
      'Monomax',
      'Prime',
      'Viu',
      'iQiyi',
    ],
  },
  {
    title: 'รายการทีวีล่าสุด',
    kind: 'channel',
    items: placeholders('ช่อง', 7),
  },
  { title: 'TV Guide', kind: 'guide', items: [tvGuide, ...tvGuidePrograms] },
  {
    title: 'เตรียมตัวให้พร้อม แมตซ์เหล่านี้กำลังจะเริ่ม',
    kind: 'match',
    items: matches,
  },
  { title: 'Reminder List', kind: 'match', items: demoReminders },
  {
    title: 'UEFA Champions League · LIVE & Upcoming',
    kind: 'uefa',
    items: uefaMatches,
  },
  { title: 'League & Tournament', kind: 'leagues', items: leagues },
  {
    title: 'ไฮไลท์วันนี้',
    kind: 'poster',
    items: placeholders('ไฮไลท์'),
  },
  { title: 'Short Drama', kind: 'poster', items: placeholders('Short Drama') },
  {
    title: 'ช่องยอดนิยม',
    kind: 'popular',
    items: placeholders('ช่อง', 10),
  },
  {
    title: 'Asanee-Wassan farewell concert',
    kind: 'landscape',
    items: placeholders('Concert', 5),
  },
  { title: 'Hot Deals', kind: 'deals', items: packages },
  {
    title: 'Thai league',
    kind: 'landscape',
    items: placeholders('Thai League', 5),
  },
  {
    title: 'Thai league',
    kind: 'landscape',
    items: placeholders('Thai League Highlights', 5),
  },
  { title: 'Banner', kind: 'banner', items: ['Banner'] },
  {
    title: 'แนะนำโดย MONOMAX',
    kind: 'poster',
    items: placeholders('MONOMAX'),
  },
  {
    title: 'ซีรีส์',
    kind: 'series',
    items: [...placeholders('ซีรีส์', 6), 'ดูเพิ่มเติม'],
  },
  {
    title: 'ซีรีส์',
    kind: 'series',
    items: [...placeholders('ซีรีส์', 6), 'ดูเพิ่มเติม'],
  },
  {
    title: 'Grab The Mic',
    kind: 'grab',
    items: placeholders('Content Title', 7),
  },
]
export default function TvHome({
  primaryRef,
  onOpenSports,
  onOpenMovies,
  onOpenLeague,
  onOpenMatch,
  offerClaimed,
  onClaimOffer,
  onOpenDealsList,
}) {
  const [slide, setSlide] = useState(0)
  const [saved, setSaved] = useState([])
  const [detail, setDetail] = useState(null)
  const [offer, setOffer] = useState(null)
  const [lastContent, setLastContent] = useState('home-play')
  const viewport = useRef(null)
  const opener = useRef(null)
  const closeButton = useRef(null)
  const slides = offerClaimed ? homeSlides.slice(1) : homeSlides
  const current = slides[slide]
  const reminders = [
    ...saved,
    ...demoReminders.filter((title) => !saved.includes(title)),
  ]
  const rows = homeRows.map((row) =>
    row.items === demoReminders
      ? { ...row, items: reminders }
      : row.kind === 'deals'
        ? { ...row, items: hotDealsItems(offerClaimed) }
        : row,
  )
  const [, , rowIndex, cardIndex] = lastContent.split('-')
  const focusedRow = rows[rowIndex]
  const previewItem = focusedRow?.items[cardIndex]
  const previewTitle = previewItem?.title ?? previewItem
  const uefaFocused = focusedRow?.kind === 'uefa'
  const offerBanner = !previewTitle && current.offer
  const previewPosition = Number(rowIndex) * 11 + Number(cardIndex) * 7
  useEffect(() => {
    if (detail) closeButton.current?.focus()
  }, [detail])
  function focusContent(id) {
    viewport.current?.parentElement
      .querySelector('[data-remote="' + id + '"]')
      ?.focus({ preventScroll: true })
  }
  function showDetail(title, description = 'Mock content preview') {
    opener.current = document.activeElement.dataset.remote
    setDetail({ title, description })
  }
  function showOffer(source) {
    opener.current = document.activeElement.dataset.remote
    setOffer(source)
  }
  function closeDetail() {
    setOffer(null)
    setDetail(null)
    requestAnimationFrame(() => {
      focusContent(opener.current ?? 'home-play')
    })
  }
  function openCategory(title) {
    if (title === 'กีฬา' || title === 'Sports') onOpenSports()
    else if (onOpenMovies && (title === 'หนัง & ซีรีส์' || title === 'Movies'))
      onOpenMovies()
    else if (title === 'ช่องทีวี' || title === 'TV Guide') {
      const kind = title === 'TV Guide' ? 'guide' : 'channel'
      focusContent(
        'home-row-' + rows.findIndex((row) => row.kind === kind) + '-0',
      )
    } else if (title === 'Home') focusContent('home-play')
    else showDetail(title)
  }
  function followFocus(event) {
    const id = event.target.closest('button[data-remote]')?.dataset.remote
    if (id && !id.startsWith('home-nav-')) setLastContent(id)
  }
  useLayoutEffect(() => {
    const view = viewport.current
    if (!previewTitle) {
      view.scrollTop = 0
      return
    }
    const button = view.querySelector('[data-remote="' + lastContent + '"]')
    if (!button) return
    const rect = button.getBoundingClientRect()
    const bounds = view.getBoundingClientRect()
    const scale = bounds.height / view.clientHeight
    const track = button.closest('.sports-track')
    const trackBounds = track.getBoundingClientRect()
    if (rect.left < trackBounds.left + 8 * scale)
      track.scrollLeft += (rect.left - trackBounds.left) / scale - 12
    if (rect.right > trackBounds.right - 8 * scale)
      track.scrollLeft += (rect.right - trackBounds.right) / scale + 12
    const rail = button.closest('.tv-home-row')
    view.scrollBy({
      top: (rail.getBoundingClientRect().top - bounds.top) / scale - 14,
      behavior: uefaFocused && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant',
    })
  }, [lastContent, previewTitle, detail])
  const screen = h(
    'article',
    {
      className: 'sports-main tv-home',
      'data-card-preview': Boolean(previewTitle),
      'data-uefa-focused': uefaFocused,
      'data-offer-banner': Boolean(offerBanner),
      'aria-label': 'TV Home',
      onFocus: followFocus,
    },
    uefaFocused &&
      h(
        'div',
        { className: 'sports-hero sports-hero-uefa', 'aria-hidden': 'true' },
        h(
          'div',
          { className: 'sports-focus-background' },
          h(SportsImage, { name: 'trophy' }),
        ),
      ),
    h(
      'nav',
      { className: 'sports-sidebar', 'aria-label': 'TV navigation' },
      navigation.map(([title, icon], index) =>
        h(
          'button',
          {
            type: 'button',
            key: title,
            'aria-label': title,
            'aria-current': title === 'Home' ? 'page' : void 0,
            'data-remote': 'home-nav-' + index,
            'data-up': index > 0 ? 'home-nav-' + (index - 1) : void 0,
            'data-down':
              index + 1 < navigation.length
                ? 'home-nav-' + (index + 1)
                : void 0,
            'data-right': lastContent,
            onClick: () => openCategory(title),
          },
          icon
            ? h('img', { src: icon, alt: '' })
            : h(SportsImage, { name: title.toLowerCase() }),
        ),
      ),
    ),
    h(
      'section',
      {
        className: 'tv-home-hero',
        'aria-label': previewTitle ? 'Focused content' : 'Featured content',
      },
      offerBanner &&
        h(SportsImage, { name: 'placeholder', className: 'tv-home-offer-art' }),
      !previewTitle &&
        !offerBanner &&
        h('img', { className: 'tv-home-hero-mark', src: playIcon, alt: '' }),
      previewTitle &&
        !uefaFocused &&
        h(
          'div',
          {
            key: lastContent,
            className:
              'sports-focus-background sports-layout-' + (previewPosition % 3),
            style: { '--tv-preview-crop': (previewPosition % 100) + '%' },
            'aria-hidden': 'true',
          },
          h(SportsImage, { name: previewItem?.image ?? 'placeholder' }),
        ),
      uefaFocused
        ? h(
            'div',
            { className: 'sports-focus-summary sports-fixture-preview' },
            h('span', { className: 'sports-uefa-label' }, previewItem.league),
            h('h2', null, previewItem.title),
            h(FixturePreview, { item: previewItem }),
          )
        : offerBanner
          ? h(
              'div',
              { className: 'sports-focus-summary tv-home-offer-summary' },
              h('h2', null, current.title),
              h('p', null, 'Offer for you'),
            )
          : h('h2', null, previewTitle ?? current.title),
      h(
        'div',
        {
          className: 'tv-home-controls',
          'data-offer-banner': Boolean(offerBanner),
          'aria-hidden': Boolean(previewTitle),
        },
        h(
          'div',
          {
            className: offerBanner ? 'sports-promo-actions' : 'tv-home-actions',
          },
          h(
            'button',
            {
              type: 'button',
              className: offerBanner
                ? 'sports-promo-subscribe'
                : 'tv-home-primary',
              ref: primaryRef,
              tabIndex: previewTitle ? -1 : 0,
              'data-remote': 'home-play',
              'data-left': 'home-nav-1',
              'data-right': current.offer
                ? 'home-slide-' + slide
                : 'home-remind',
              'data-down': 'home-row-0-0',
              onClick: () =>
                current.offer
                  ? showOffer('banner')
                  : showDetail(current.title, 'Playback preview'),
            },
            current.offer ? 'Redeem' : 'Play',
          ),
          !current.offer &&
            h(
              'button',
              {
                type: 'button',
                tabIndex: previewTitle ? -1 : 0,
                'data-remote': 'home-remind',
                'data-left': 'home-play',
                'data-right': 'home-slide-' + slide,
                'data-down': 'home-row-0-0',
                'aria-pressed': saved.includes(current.title),
                onClick: () =>
                  setSaved((items) =>
                    items.includes(current.title)
                      ? items.filter((title) => title !== current.title)
                      : [current.title, ...items],
                  ),
              },
              saved.includes(current.title) ? 'Reminder Set' : 'Set Reminder',
            ),
        ),
        h(Pagination, {
          items: slides,
          selected: slide,
          onSelect: setSlide,
          navigationFor: (index) => ({
            tabIndex: previewTitle ? -1 : 0,
            'data-remote': 'home-slide-' + index,
            'data-left':
              index === 0
                ? current.offer
                  ? 'home-play'
                  : 'home-remind'
                : 'home-slide-' + (index - 1),
            'data-right':
              index + 1 < slides.length ? 'home-slide-' + (index + 1) : void 0,
            'data-up': 'home-play',
            'data-down': 'home-row-0-0',
          }),
        }),
      ),
    ),
    h(
      'div',
      { className: 'tv-home-scroll', ref: viewport },
      h(
        'div',
        { className: 'tv-home-rows' },
        rows.map(({ title, kind, items }, row) => {
          const textCard = kind === 'category' || kind === 'apps'
          const iconCard = ['channel', 'popular'].includes(kind)
          const withCaption = ['match', 'grab'].includes(kind)
          const heading = textCard || kind === 'banner' ? void 0 : title
          const navigationFor = (index) => ({
            'data-remote': 'home-row-' + row + '-' + index,
            'data-left':
              index > 0 ? 'home-row-' + row + '-' + (index - 1) : 'home-nav-1',
            'data-right':
              index + 1 < items.length
                ? 'home-row-' + row + '-' + (index + 1)
                : void 0,
            'data-up':
              row === 0
                ? 'home-play'
                : 'home-row-' +
                  (row - 1) +
                  '-' +
                  Math.min(index, rows[row - 1].items.length - 1),
            'data-down':
              row + 1 < rows.length ? 'home-row-' + (row + 1) + '-0' : void 0,
          })
          if (kind === 'uefa')
            return h(ChampionsRail, {
              key: kind,
              className: 'tv-home-row',
              items,
              focused: uefaFocused,
              navigationFor,
              onChoose: onOpenMatch,
            })
          if (kind === 'deals')
            return h(HotDealsRail, {
              key: kind,
              className: 'tv-home-row tv-home-deals',
              items,
              showBackdrop: false,
              navigationFor,
              onChoose: (item) =>
                item.type === 'package-list'
                  ? onOpenDealsList()
                  : item.offer
                    ? showOffer('deals')
                    : showDetail(item.title, item.price),
            })
          if (kind === 'guide')
            return h(TvGuideRail, {
              key: kind,
              className: 'tv-home-row tv-home-guide',
              navigationFor,
              onChoose: (item) =>
                showDetail(
                  item.title,
                  item.next
                    ? item.channel + ' · Next: ' + item.next.title
                    : tvGuidePrograms
                        .map(
                          (program) => program.channel + ' · ' + program.title,
                        )
                        .join(' / '),
                ),
            })
          if (kind === 'leagues')
            return h(
              ProjectedRail,
              { key: kind, title, className: 'tv-home-row' },
              items.map((item, index) =>
                h(LogoCard, {
                  key: item.id,
                  item,
                  navigationProps: navigationFor(index),
                  onChoose: (league) => onOpenLeague(league.id),
                }),
              ),
            )
          return h(
            ProjectedRail,
            {
              key: row,
              title: heading,
              className: 'tv-home-row tv-home-' + kind,
            },
            items.map((item, index) =>
              h(
                'button',
                {
                  type: 'button',
                  key: item,
                  'aria-label': item,
                  ...navigationFor(index),
                  onClick: () =>
                    kind === 'category' ? openCategory(item) : showDetail(item),
                },
                textCard
                  ? item
                  : iconCard
                    ? h('span', { className: 'tv-home-icon-placeholder' })
                    : h(
                        'span',
                        { className: 'tv-home-media' },
                        h(SportsImage, { name: 'placeholder' }),
                        h(
                          'span',
                          null,
                          kind === 'banner' || item === 'ดูเพิ่มเติม'
                            ? item
                            : ['poster', 'series', 'grab'].includes(kind)
                              ? '2:3'
                              : '16:9',
                        ),
                      ),
                withCaption &&
                  h(
                    Fragment,
                    null,
                    h('strong', null, item),
                    h('small', null, 'Date / Time'),
                  ),
              ),
            ),
          )
        }),
      ),
    ),
  )
  if (!detail)
    return h(PackageOfferFlow, {
      active: Boolean(offer),
      screen,
      onClose: (claimed) => {
        if (claimed === true) {
          setSlide(0)
          onClaimOffer()
        }
        closeDetail()
      },
    })
  return h(
    CheckoutModal,
    {
      kind: 'confirm',
      title: detail.title,
      className: 'sports-details-modal',
      backdrop: screen,
      onKeyDown: (event) => {
        if (event.key === 'Escape') {
          event.preventDefault()
          event.stopPropagation()
          closeDetail()
        }
      },
    },
    h('p', { className: 'checkout-instructions' }, detail.description),
    h(
      'div',
      { className: 'checkout-actions' },
      h(
        'button',
        {
          type: 'button',
          className: 'checkout-cancel',
          ref: closeButton,
          onClick: closeDetail,
        },
        'Back',
      ),
    ),
  )
}
