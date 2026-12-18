import { h, Fragment, useEffect, useRef, useState } from './dom.js'
import { CheckoutModal, OtpEntry } from './Checkout.js'
const assets = {
  './assets/sports/basketball.jpg': new URL(
    '../assets/sports/basketball.jpg',
    import.meta.url,
  ).href,
  './assets/sports/bundesliga.png': new URL(
    '../assets/sports/bundesliga.png',
    import.meta.url,
  ).href,
  './assets/sports/category.png': new URL(
    '../assets/sports/category.png',
    import.meta.url,
  ).href,
  './assets/sports/champions.png': new URL(
    '../assets/sports/champions.png',
    import.meta.url,
  ).href,
  './assets/sports/conference.png': new URL(
    '../assets/sports/conference.png',
    import.meta.url,
  ).href,
  './assets/sports/europa.png': new URL(
    '../assets/sports/europa.png',
    import.meta.url,
  ).href,
  './assets/sports/football.jpg': new URL(
    '../assets/sports/football.jpg',
    import.meta.url,
  ).href,
  './assets/sports/hero-mark.svg': new URL(
    '../assets/sports/hero-mark.svg',
    import.meta.url,
  ).href,
  './assets/sports/home.svg': new URL(
    '../assets/sports/home.svg',
    import.meta.url,
  ).href,
  './assets/sports/image-mark.svg': new URL(
    '../assets/sports/image-mark.svg',
    import.meta.url,
  ).href,
  './assets/sports/league-back-button.svg': new URL(
    '../assets/sports/league-back-button.svg',
    import.meta.url,
  ).href,
  './assets/sports/league-back-icon.svg': new URL(
    '../assets/sports/league-back-icon.svg',
    import.meta.url,
  ).href,
  './assets/sports/live.svg': new URL(
    '../assets/sports/live.svg',
    import.meta.url,
  ).href,
  './assets/sports/motogp.png': new URL(
    '../assets/sports/motogp.png',
    import.meta.url,
  ).href,
  './assets/sports/movies.svg': new URL(
    '../assets/sports/movies.svg',
    import.meta.url,
  ).href,
  './assets/sports/nba.png': new URL(
    '../assets/sports/nba.png',
    import.meta.url,
  ).href,
  './assets/sports/news.svg': new URL(
    '../assets/sports/news.svg',
    import.meta.url,
  ).href,
  './assets/sports/nfl.png': new URL(
    '../assets/sports/nfl.png',
    import.meta.url,
  ).href,
  './assets/sports/pack-shadow-a.svg': new URL(
    '../assets/sports/pack-shadow-a.svg',
    import.meta.url,
  ).href,
  './assets/sports/pack-shadow-b.svg': new URL(
    '../assets/sports/pack-shadow-b.svg',
    import.meta.url,
  ).href,
  './assets/sports/pack-shine-a.svg': new URL(
    '../assets/sports/pack-shine-a.svg',
    import.meta.url,
  ).href,
  './assets/sports/pack-shine-b.svg': new URL(
    '../assets/sports/pack-shine-b.svg',
    import.meta.url,
  ).href,
  './assets/sports/pack-shine-c.svg': new URL(
    '../assets/sports/pack-shine-c.svg',
    import.meta.url,
  ).href,
  './assets/sports/pga.png': new URL(
    '../assets/sports/pga.png',
    import.meta.url,
  ).href,
  './assets/sports/placeholder.png': new URL(
    '../assets/sports/placeholder.png',
    import.meta.url,
  ).href,
  './assets/sports/play-wordmark.svg': new URL(
    '../assets/sports/play-wordmark.svg',
    import.meta.url,
  ).href,
  './assets/sports/premier-league-campaign.jpg': new URL(
    '../assets/sports/premier-league-campaign.jpg',
    import.meta.url,
  ).href,
  './assets/sports/premium.svg': new URL(
    '../assets/sports/premium.svg',
    import.meta.url,
  ).href,
  './assets/sports/rws.png': new URL(
    '../assets/sports/rws.png',
    import.meta.url,
  ).href,
  './assets/sports/search.svg': new URL(
    '../assets/sports/search.svg',
    import.meta.url,
  ).href,
  './assets/sports/settings.svg': new URL(
    '../assets/sports/settings.svg',
    import.meta.url,
  ).href,
  './assets/sports/sports.svg': new URL(
    '../assets/sports/sports.svg',
    import.meta.url,
  ).href,
  './assets/sports/thai.png': new URL(
    '../assets/sports/thai.png',
    import.meta.url,
  ).href,
  './assets/sports/trophy-shade-a.svg': new URL(
    '../assets/sports/trophy-shade-a.svg',
    import.meta.url,
  ).href,
  './assets/sports/trophy-shade-b.svg': new URL(
    '../assets/sports/trophy-shade-b.svg',
    import.meta.url,
  ).href,
  './assets/sports/trophy.png': new URL(
    '../assets/sports/trophy.png',
    import.meta.url,
  ).href,
  './assets/sports/tv-guide.svg': new URL(
    '../assets/sports/tv-guide.svg',
    import.meta.url,
  ).href,
}
const art = Object.fromEntries(
  Object.entries(assets).map(([path, url]) => [
    path.split('/').at(-1).split('.')[0],
    url,
  ]),
)
export const promotions = [
  {
    title: 'Premier League',
    detail: 'Watch live on AIS PLAY and MONOMAX',
    image: 'premier-league-campaign',
    offer: 'PLAY MONOMAX Standard · 199 Baht / Month or 1,999 Baht / Year',
  },
  {
    title: 'UEFA Champions League',
    detail: 'Explore matches, highlights and replays',
    image: 'trophy',
  },
  {
    title: 'NBA',
    detail: 'Explore live games and highlights',
    image: 'basketball',
  },
]
const sportNames = [
  'All',
  'Football',
  'Motorsports',
  'Golf',
  'Basketball',
  'Tennis',
  'Rugby',
  'Boxing',
  'Pool 9 Ball',
  'American Football',
  'Thai Boxing',
  'Other Sport Channel',
]
const scheduleSports = [
  'Football',
  'Basketball',
  ...sportNames.filter(
    (name) =>
      ![
        'All',
        'Football',
        'Basketball',
        'Boxing',
        'Other Sport Channel',
      ].includes(name),
  ),
]
const schedules = scheduleSports.map((name) => 'Match Schedule ' + name)
const navigation = [
  'Search',
  'Home',
  'TV Guide',
  'Sports',
  'Movies',
  'News',
  'Settings',
]
export const leagues = [
  ['champions', 'UEFA Champions League', 'Football', 'champions'],
  ['bundesliga', 'Bundesliga', 'Football', 'bundesliga'],
  ['europa', 'UEFA Europa League', 'Football', 'europa'],
  ['conference', 'UEFA Conference League', 'Football', 'conference'],
  ['thai', 'Thai League 1', 'Football', 'thai'],
  ['nba', 'NBA', 'Basketball', 'nba'],
  ['nfl', 'NFL', 'American Football', 'nfl'],
  ['motogp', 'MotoGP', 'Motorsports', 'motogp'],
  ['rws', 'Rajadamnern', 'Thai Boxing', 'rws'],
  ['pga', 'PGA Tour', 'Golf', 'pga'],
  ['worldsbk', 'WorldSBK', 'Motorsports'],
  ['universal-bangkok-open', 'Universal Bangkok Open', 'Pool 9 Ball'],
  ['wtgl', 'WTGL', 'Golf'],
  ['thai-league-2', 'Thai League 2', 'Football'],
  ['thai-league-3', 'Thai League 3', 'Football'],
  ['chang-fa-cup', 'Chang FA Cup', 'Football'],
  ['pea-u21-youngster-league', 'PEA U21 Youngster League', 'Football'],
  ['thai-womens-league-1', "Thai Women's League 1", 'Football'],
  ['thai-womens-league-2', "Thai Women's League 2", 'Football'],
  ['muang-thai-cup', 'Muang Thai Cup', 'Football'],
  ['manchester-united-tv', 'Manchester United TV', 'Football'],
  ['real-madrid-tv', 'Real Madrid TV', 'Football'],
  ['lpga-tour', 'LPGA Tour', 'Golf'],
  ['dp-world-tour', 'DP World Tour', 'Golf'],
  ['atp-tour', 'ATP Tour', 'Tennis'],
  ['wnba', 'WNBA', 'Basketball'],
  ['eurosport', 'Eurosport', 'Other Sport Channel'],
  ['premier-sports', 'Premier Sports', 'Other Sport Channel'],
  ['w-sport', 'W-Sport', 'Other Sport Channel'],
].map(([id, title, sport, image]) => ({
  id,
  title,
  sport,
  image,
  type: 'league',
}))
export const liveLeagueIds = ['champions', 'bundesliga', 'nba']
export function getSportsLeague(id) {
  if (id === 'premier-league')
    return { id, title: 'Premier League', sport: 'Football', type: 'league' }
  return leagues.find((league) => league.id === id) ?? leagues[0]
}
const fixtures = [
  ['Dortmund vs Bayern', 'Football', 'Bundesliga', 'football', 'Live now'],
  ['Boston vs Los Angeles', 'Basketball', 'NBA', 'basketball', 'Live now'],
  [
    'Madrid vs Manchester',
    'Football',
    'UEFA Champions League',
    'football',
    'Starting soon',
  ],
  ['Buriram vs Bangkok', 'Football', 'Thai League 1', 'trophy', '21:00'],
  ['Grand Prix qualifying', 'Motorsports', 'MotoGP', 'motogp', '21:30'],
  ['Final round', 'Golf', 'PGA Tour', 'pga', '23:30'],
  ['Singles semifinal', 'Tennis', 'ATP Tour', null, '02:00'],
  ['International test match', 'Rugby', 'Rugby', 'football', '20:00'],
  ['Fight Night', 'Thai Boxing', 'Rajadamnern', 'rws', '22:00'],
  ['Chicago vs New York', 'Basketball', 'NBA', 'basketball', '23:00'],
  ['European matchday', 'Football', 'UEFA Europa League', 'trophy', '00:30'],
].map(([title, sport, league, image, time], id) => ({
  title,
  sport,
  league,
  image,
  time,
  id,
  type: 'fixture',
}))
export const packages = [
  ['PLAY ULTIMATE', '999 Baht / Month'],
  ['PLAY PREMIUM PLUS', '299 Baht / Month'],
  ['PLAY INTER', '279 Baht / Month'],
  ['PLAY ALL', '299 Baht / Month'],
  ['MONOMAX Sports Standard', '399 Baht / Month'],
  ['MONOMAX Sports Basic', '199 Baht / Month'],
  ['PLAY PREMIUM', '199 Baht / Month'],
].map(([title, price]) => ({ title, price, type: 'package' }))
packages.unshift({
  title: 'PLAY Premium',
  price: 'Free for 3 months',
  offer: 'Offer for you',
  type: 'package',
})
export const seeAllPackages = { title: 'See All', type: 'package-list' }
export function hotDealsItems(offerClaimed) {
  return [...(offerClaimed ? packages.slice(1) : packages), seeAllPackages]
}
const clubs = [
  'Dortmund',
  'Bayern',
  'Real Madrid',
  'Manchester City',
  'Liverpool',
  'Barcelona',
  'Inter',
  'Arsenal',
  'Buriram United',
  'Bangkok United',
]
const nbaTeams = [
  'Boston',
  'Los Angeles',
  'Chicago',
  'New York',
  'Golden State',
  'Miami',
  'Dallas',
  'Denver',
  'Milwaukee',
  'Phoenix',
]
function fillFixtureRail(items) {
  if (!items.length || items.length >= 8) return items
  return [
    ...items,
    ...Array.from({ length: 8 - items.length }, (_, index) => {
      const item = items[index % items.length]
      return {
        ...item,
        id: 'sample-' + index,
        title: item.title + ' · Matchday ' + (index + 2),
      }
    }),
  ]
}
const leagueRails = [
  [
    'bundesliga',
    'Bundesliga',
    'Football',
    'football',
    ['Leipzig vs Leverkusen', 'Frankfurt vs Stuttgart'],
  ],
  [
    'nba',
    'NBA',
    'Basketball',
    'basketball',
    ['Denver vs Phoenix', 'Milwaukee vs Miami'],
  ],
  [
    'thai',
    'Thai League 1',
    'Football',
    'football',
    ['Port vs BG Pathum', 'Muangthong vs Ratchaburi'],
  ],
].flatMap(([id, league, sport, image, matches]) => [
  {
    id: id + 'Highlight',
    title: league + ' Highlights',
    sport,
    mode: 'highlights',
    items: fillFixtureRail([
      ...fixtures.filter((item) => item.league === league),
      { id, title: matches[0], league, sport, image, type: 'fixture' },
    ]),
  },
  {
    id: id + 'Upcoming',
    title: league + ' Upcoming',
    sport,
    mode: 'live',
    items: fillFixtureRail(
      matches.map((title, index) => ({
        id: index,
        title,
        league,
        sport,
        image,
        time: ['21:00', '23:00'][index],
        type: 'fixture',
      })),
    ),
  },
])
const rows = [
  'live',
  'sports',
  'champions',
  'leagues',
  'epg',
  'highlights',
  'reruns',
  ...leagueRails.map((rail) => rail.id),
  'schedule',
  'packages',
  'clubs',
  'nba',
  'related',
  'top',
]
function sportsRows(version) {
  const order =
    version === 'A' || version === 'C'
      ? ['sports', 'live', ...rows.slice(2)]
      : rows
  return order.flatMap((row) =>
    row === 'bundesligaHighlight' ? ['bundesligaLive', row] : [row],
  )
}
export function SportsImage({ name, className, ...props }) {
  return art[name]
    ? h('img', { src: art[name], alt: '', className, ...props })
    : null
}
function PackageBackdrop() {
  return h(
    'div',
    { className: 'sports-package-backdrop', 'aria-hidden': 'true' },
    [
      'pack-shine-a',
      'pack-shine-b',
      'pack-shine-c',
      'pack-shadow-a',
      'pack-shadow-b',
    ].map((name) =>
      h(SportsImage, { name, key: name, className: 'sports-decor ' + name }),
    ),
  )
}
export function Pagination({ items, selected, onSelect, navigationFor }) {
  return h(
    'div',
    {
      className: 'sports-pagination',
      role: 'group',
      'aria-label': 'Featured items',
    },
    items.map((item, index) =>
      h(
        'button',
        {
          key: item.title,
          type: 'button',
          'aria-label': item.title,
          'aria-pressed': index === selected,
          ...navigationFor(index),
          onFocus: () => onSelect(index),
          onClick: () => onSelect(index),
        },
        h('span', null),
      ),
    ),
  )
}
const previewStartedAt = Date.now()
export function UpcomingCountdown({ startingSoon }) {
  const duration = startingSoon ? 16 * 60 + 12 : 23 * 3600 + 59 * 60 + 59
  const [remaining, setRemaining] = useState(duration)
  useEffect(() => {
    function update() {
      setRemaining(
        Math.max(
          0,
          duration - Math.floor((Date.now() - previewStartedAt) / 1e3),
        ),
      )
    }
    update()
    const timer = window.setInterval(update, 1e3)
    return () => window.clearInterval(timer)
  }, [duration])
  const parts = [
    Math.floor(remaining / 3600),
    Math.floor(remaining / 60) % 60,
    remaining % 60,
  ]
  return h(
    'span',
    { className: 'sports-preview-countdown' },
    'เริ่มใน ',
    h(
      'span',
      { className: 'sports-preview-time' },
      h('b', null, String(parts[0]).padStart(2, '0')),
      ':',
      h('b', null, String(parts[1]).padStart(2, '0')),
      ':',
      h('b', null, String(parts[2]).padStart(2, '0')),
    ),
  )
}
export function FixturePreview({ item }) {
  const live = item.time === 'Live now'
  const startingSoon = item.time === 'Starting soon'
  const kickoff = live || startingSoon ? '22:00' : item.time
  return h(
    Fragment,
    null,
    h('p', { className: 'sports-preview-channel' }, 'ช่อง 501: Monomax1'),
    h(
      'div',
      { className: 'sports-preview-badges' },
      live
        ? h('span', { className: 'sports-preview-live' }, 'LIVE')
        : h(UpcomingCountdown, { key: item.id, startingSoon }),
      h('span', { 'aria-hidden': 'true' }, '•'),
      h(SportsImage, { name: 'premium', className: 'sports-preview-premium' }),
      h('span', { className: 'sports-preview-tag' }, item.league),
      h('span', { className: 'sports-preview-tag' }, '4K'),
      h('span', { className: 'sports-preview-tag' }, 'ทีวี'),
    ),
    h('p', null, item.title, ' 7 ก.พ. 69 | ', kickoff, ' น.'),
  )
}
function ReplayPreview({ item, rerun }) {
  return h(
    Fragment,
    null,
    h(
      'div',
      { className: 'sports-preview-badges sports-replay-badges' },
      h(SportsImage, { name: 'premium', className: 'sports-preview-premium' }),
      h('span', { className: 'sports-preview-tag' }, item.sport),
      h('span', { className: 'sports-preview-tag' }, item.league),
      h(
        'span',
        { className: 'sports-preview-tag' },
        rerun ? '90 min' : '6 min',
      ),
      h(
        'span',
        { className: 'sports-preview-tag' },
        rerun ? 'Rerun' : 'Highlight',
      ),
    ),
    h(
      'p',
      { className: 'sports-replay-description' },
      'A closer look at the key plays and standout moments from the match.',
    ),
  )
}
export function FixtureCard({ item, mode, navigationProps, onChoose }) {
  return h(
    'button',
    {
      className:
        mode === 'highlights'
          ? 'sports-fixture sports-fixture-portrait'
          : 'sports-fixture',
      type: 'button',
      'aria-label':
        mode === 'highlights' ? 'Highlight · ' + item.title : void 0,
      ...navigationProps,
      onClick: () => onChoose(item),
    },
    h(
      'span',
      { className: 'sports-fixture-media' },
      h(SportsImage, { name: 'placeholder', className: 'sports-checker' }),
      h(SportsImage, { name: 'premium', className: 'sports-premium' }),
      h(SportsImage, {
        name: 'placeholder',
        className: 'sports-channel-placeholder',
      }),
      mode === 'live' &&
        (item.time === 'Live now'
          ? h(SportsImage, { name: 'live', className: 'sports-live-icon' })
          : item.time === 'Starting soon'
            ? h(
                'span',
                { className: 'sports-time' },
                'Starting in ',
                h('b', null, '00'),
                ' : ',
                h('b', null, '16'),
                ' : ',
                h('b', null, '12'),
              )
            : h('span', { className: 'sports-time' }, 'Today · ', item.time)),
    ),
    mode !== 'highlights' &&
      h(
        Fragment,
        null,
        h(
          'span',
          { className: 'sports-fixture-title' },
          mode === 'reruns' ? 'Rerun' : item.title,
        ),
        h(
          'span',
          { className: 'sports-fixture-meta' },
          mode === 'live' ? item.league : item.title,
          mode === 'live' &&
            item.time === 'Starting soon' &&
            h('span', null, 'Coming Soon'),
        ),
      ),
  )
}
export function LogoCard({ item, navigationProps, onChoose, live }) {
  const league = item.type === 'league'
  return h(
    'button',
    {
      className:
        league
          ? 'sports-logo-card sports-league-card'
          : 'sports-logo-card',
      type: 'button',
      'aria-label': live ? item.title + ' · LIVE' : item.title,
      ...navigationProps,
      onMouseDown: (event) => {
        if (event.button === 0) event.preventDefault()
      },
      onClick: (event) => {
        event.currentTarget.focus({ preventScroll: true })
        onChoose(item)
      },
    },
    h(SportsImage, { name: item.image ?? 'placeholder' }),
    live && h('small', { className: 'sports-league-live' }, 'LIVE'),
  )
}
export function ProjectedRail({ title, children, className = '' }) {
  return h(
    'section',
    { className: 'sports-rail ' + className, 'aria-label': title },
    title && h('h2', null, title),
    h('div', { className: 'sports-track' }, children),
  )
}
export function ChampionsRail({
  items,
  focused,
  navigationFor,
  onChoose,
  className = '',
}) {
  return h(
    'section',
    {
      className: 'sports-feature sports-champions ' + className,
      'data-focused': focused,
      'aria-label': 'UEFA Champions League',
      onClick: (event) => {
        if (!focused) event.currentTarget.querySelector('button')?.focus({ preventScroll: true })
      },
    },
    h('div', { className: 'sports-champions-banner', 'aria-hidden': 'true' },
      h(SportsImage, { name: 'trophy' }),
    ),
    h(
      ProjectedRail,
      { title: 'UEFA Champions League · LIVE & Upcoming' },
      items.map((item, index) =>
        h(FixtureCard, {
          key: item.id,
          item,
          mode: 'live',
          navigationProps: navigationFor(index),
          onChoose,
        }),
      ),
    ),
  )
}
export function TvGuideRail({ navigationFor, onChoose, className = '' }) {
  return h(
    ProjectedRail,
    { title: 'TV Guide', className: 'sports-epg ' + className },
    h(
      'button',
      {
        className: 'sports-epg-all',
        type: 'button',
        ...navigationFor(0),
        onClick: () => onChoose(tvGuide),
      },
      h('strong', null, 'TV Guide'),
      h('span', null, 'View all'),
    ),
    tvGuidePrograms.map((program, index) =>
      h(
        'button',
        {
          className: 'sports-epg-card',
          type: 'button',
          key: program.id,
          ...navigationFor(index + 1),
          onClick: () => onChoose(program),
        },
        h(
          'span',
          { className: 'sports-epg-now' },
          h('strong', { className: 'sports-epg-channel' }, program.channel),
          h('strong', { className: 'sports-epg-title' }, program.title),
          h('span', null, 'Started at ', program.started),
          h('span', {
            className: 'sports-epg-progress',
            'aria-hidden': 'true',
          }),
        ),
        h(
          'span',
          { className: 'sports-epg-next' },
          h('strong', { className: 'sports-epg-title' }, program.next.title),
          h('span', null, 'Starts at ', program.next.time),
        ),
      ),
    ),
  )
}
export function HotDealsRail({
  items,
  focused,
  navigationFor,
  onChoose,
  className = '',
  showBackdrop = true,
}) {
  return h(
    'section',
    {
      className: 'sports-feature sports-packages ' + className,
      'data-focused': focused,
      'aria-label': 'Hot Deals',
    },
    showBackdrop && !focused && h(PackageBackdrop, null),
    h(
      ProjectedRail,
      { title: 'Hot Deals' },
      items.map((item, index) =>
        h(
          'button',
          {
            type: 'button',
            key: item.offer ?? item.title,
            className: 'sports-package',
            ...navigationFor(index),
            onClick: () => onChoose(item),
          },
          h(
            'span',
            { className: 'sports-package-art' },
            h(SportsImage, { name: 'placeholder' }),
            item.type === 'package-list'
              ? h('span', { className: 'sports-package-see-all' }, 'See All →')
              : item.offer
                ? h('span', { className: 'sports-package-offer' }, item.offer)
                : h(SportsImage, {
                    className: 'sports-package-mark',
                    name: 'image-mark',
                  }),
          ),
          item.type !== 'package-list' &&
            h(
              Fragment,
              null,
              h('span', null, item.price),
              h('small', null, item.title),
            ),
        ),
      ),
    ),
  )
}
export function SportsCampaignPrices() {
  return h(
    'div',
    { className: 'sports-campaign-prices' },
    h('p', null, 'AIS PLAY ', h('span', null, '×'), ' MONOMAX'),
    h(
      'div',
      null,
      h('span', null, h('strong', null, '199'), ' บาท/เดือน'),
      h('span', null, h('strong', null, '1,999'), ' บาท/ปี'),
    ),
  )
}
export function PackageOfferFlow({
  active,
  screen,
  onClose,
  directOtp = false,
  paid = false,
  mobile = false,
}) {
  const firstStep = directOtp ? 'otp' : 'confirm'
  const [offerStep, setOfferStep] = useState(firstStep)
  const packageTitle = paid ? 'UCL Pass' : packages[0].title
  const [offerToast, setOfferToast] = useState('')
  const closeButton = useRef(null)
  const loadingStatus = useRef(null)
  const close = useRef(onClose)
  close.current = onClose
  useEffect(() => {
    if (!active) return
    if (offerStep !== 'loading') {
      closeButton.current?.focus({ preventScroll: true })
      return
    }
    loadingStatus.current?.focus({ preventScroll: true })
    const timer = window.setTimeout(() => {
      setOfferToast(
        paid
          ? 'Enjoy watching with ' + packageTitle + '.'
          : 'Enjoy ' + packageTitle + ' free for 3 months.',
      )
      setOfferStep(firstStep)
      close.current(true)
    }, 1800)
    return () => window.clearTimeout(timer)
  }, [active, firstStep, offerStep, packageTitle, paid])
  useEffect(() => {
    if (!offerToast) return
    const timer = window.setTimeout(() => setOfferToast(''), 4e3)
    return () => window.clearTimeout(timer)
  }, [offerToast])
  if (!active)
    return h(
      Fragment,
      null,
      screen,
      offerToast &&
        h(
          'div',
          { className: 'sports-offer-toast', role: 'status' },
          h(
            'strong',
            null,
            h('span', { 'aria-hidden': 'true' }, '✓✓'),
            ' Package activated successfully',
          ),
          h('span', null, offerToast),
        ),
    )
  if (offerStep === 'otp')
    return h(OtpEntry, {
      primaryRef: closeButton,
      backdropPanel: screen,
      mobileOffer: mobile
        ? {
            price: paid ? 'THB 199/month' : 'Free for 3 months',
            detail: paid
              ? 'Renews monthly until you cancel.'
              : 'Then THB 99/month until you cancel.',
          }
        : void 0,
      offer: { title: packageTitle, phone: '092-XXX-6953' },
      description: h(
        Fragment,
        null,
        paid
          ? '199.-/month until you cancel.'
          : 'Free for 3 months, then 99.-/month unless you cancel.',
        h('br', null),
        h('br', null),
        'Mobile number: ',
        h('strong', null, '092-XXX-6953'),
      ),
      onBack: () => (directOtp ? onClose() : setOfferStep('confirm')),
      onNext: () => setOfferStep('loading'),
    })
  if (offerStep === 'loading')
    return h(
      CheckoutModal,
      {
        kind: 'confirm',
        title: packageTitle,
        className: 'sports-details-modal sports-offer-loading',
        backdrop: screen,
        onKeyDown: (event) => {
          event.preventDefault()
          event.stopPropagation()
        },
      },
      h('span', { className: 'sports-offer-spinner', 'aria-hidden': 'true' }),
      h(
        'p',
        { ref: loadingStatus, tabIndex: -1, role: 'status' },
        'Your package activation is in progress…',
      ),
      h('p', null, 'Please do not click on any keys on your remote.'),
    )
  return h(
    CheckoutModal,
    {
      kind: 'confirm',
      title: packages[0].title + ' free 3 months',
      className: 'sports-details-modal sports-offer-modal',
      backdrop: screen,
      onKeyDown: (event) => {
        if (event.key !== 'Escape') return
        event.preventDefault()
        event.stopPropagation()
        onClose()
      },
    },
    h(
      'div',
      { className: 'sports-offer-summary' },
      h(
        'div',
        { className: 'sports-offer-art' },
        h(SportsImage, { name: 'placeholder' }),
        h(SportsImage, { name: 'image-mark' }),
      ),
      h(
        'ul',
        null,
        h('li', null, 'For AIS Postpaid customers'),
        h('li', null, '1 claim per account'),
        h('li', null, 'Free for 3 months, then 99.-/month unless you cancel'),
        h('li', null, 'Valid until 31 Jan 2027'),
      ),
    ),
    h(
      'div',
      { className: 'sports-offer-account' },
      h('span', null, 'Number'),
      h('strong', null, '092-XXX-6953'),
    ),
    h(
      'p',
      { className: 'sports-offer-hint' },
      'Press the Menu button on your remote to access Terms and Conditions',
    ),
    h(
      'div',
      { className: 'checkout-actions' },
      h(
        'button',
        {
          className: 'checkout-cancel',
          type: 'button',
          'data-remote': 'offer-cancel',
          'data-right': 'offer-otp',
          onClick: onClose,
        },
        'Cancel',
      ),
      h(
        'button',
        {
          className: 'checkout-primary',
          type: 'button',
          ref: closeButton,
          'data-remote': 'offer-otp',
          'data-left': 'offer-cancel',
          onClick: () => setOfferStep('otp'),
        },
        h('span', null, 'Redeem'),
      ),
    ),
  )
}
export default function SportsMain({
  primaryRef,
  onBack,
  returnPosition,
  onOpenLeague,
  onOpenTeam,
  onOpenHome,
  onOpenMatch,
  offerClaimed,
  onClaimOffer,
  onOpenDealsList,
  showMatchSchedule,
  showLeagueLive,
  onOpenMatchSchedule,
  sportsVersion,
}) {
  const [heroIndex, setHeroIndex] = useState(0)
  const [adAfter] = useState(
    () => returnPosition?.adAfter ?? 1 + Math.floor(Math.random() * 3),
  )
  const [adSeen, setAdSeen] = useState(returnPosition?.adSeen ?? false)
  const [sport, setSport] = useState(returnPosition?.sport ?? 'All')
  const entryId =
    sportsVersion === 'B'
      ? 'live-0'
      : sportsVersion === 'C'
        ? 'sports-0'
        : 'hero'
  const [focusedId, setFocusedId] = useState(entryId)
  const [dialog, setDialog] = useState(null)
  const [watching, setWatching] = useState(false)
  const view = useRef(null)
  const page = useRef(null)
  const closeButton = useRef(null)
  const opener = useRef(null)
  const category = sport === 'Boxing' ? 'Thai Boxing' : sport
  const shownFixtures =
    sport === 'All'
      ? fixtures
      : fixtures.filter((item) => item.sport === category)
  const categoriesFirst = sportsVersion === 'A' || sportsVersion === 'C'
  const liveFixtures = categoriesFirst ? shownFixtures : fixtures
  const replays = fillFixtureRail(shownFixtures)
  const shownLeagues =
    sport === 'All'
      ? leagues
      : leagues.filter((item) => item.sport === category)
  const featured =
    sport === 'All' || sport === 'Football'
      ? leagueFixtures(getSportsLeague('champions'))
      : []
  const guidePrograms = featured.length ? tvGuidePrograms : []
  const teamRows = [
    ['clubs', 'Football Club', clubs, 'Football'],
    ['nba', 'NBA Team', nbaTeams, 'Basketball'],
  ].filter(([, , , teamSport]) => sport === 'All' || sport === teamSport)
  const shownLeagueRails = leagueRails
    .filter((rail) => sport === 'All' || rail.sport === category)
    .flatMap((rail) =>
      rail.id === 'bundesligaHighlight'
        ? [
            {
              id: 'bundesligaLive',
              title: 'Bundesliga LIVE & Upcoming',
              mode: 'live',
              items: leagueFixtures(getSportsLeague('bundesliga')),
            },
            rail,
          ]
        : [rail],
    )
  const related = (shownFixtures.length ? shownFixtures : fixtures).slice(0, 8)
  const deals = hotDealsItems(offerClaimed)
  const itemCounts = {
    ...Object.fromEntries(
      shownLeagueRails.map((rail) => [rail.id, rail.items.length]),
    ),
    live: liveFixtures.length,
    sports: sportNames.length,
    leagues: shownLeagues.length,
    highlights: replays.length,
    reruns: replays.length,
    champions: featured.length,
    epg: featured.length ? guidePrograms.length + 1 : 0,
    schedule: showMatchSchedule ? schedules.length : 0,
    packages: deals.length,
    related: related.length,
    top: 1,
    ...Object.fromEntries(teamRows.map(([id, , names]) => [id, names.length])),
  }
  const visibleRows = sportsRows(sportsVersion).filter(
    (row2) => itemCounts[row2],
  )
  const [row, position] = focusedId.split('-')
  const tile = Number(position)
  const guideProgram = guidePrograms[tile - 1]
  const promotion = promotions[heroIndex]
  const adFocused = row === 'ad'
  const marketing = row === 'hero' || adFocused
  const premierLeagueAd = marketing && heroIndex === 0
  const championsFocused = row === 'champions'
  const packagesFocused = row === 'packages'
  const teamFocused = row === 'clubs' || row === 'nba'
  const leagueRail = shownLeagueRails.find((rail) => rail.id === row)
  const fixtureFocused =
    row === 'live' || championsFocused || leagueRail?.mode === 'live'
  const replayFocused =
    row === 'highlights' ||
    row === 'reruns' ||
    leagueRail?.mode === 'highlights'
  const sectionBackground =
    row === 'epg'
      ? 'champions'
      : championsFocused || packagesFocused
        ? row
        : null
  const preview = marketing
    ? promotion
    : (leagueRail?.items[tile] ??
      {
        live: liveFixtures[tile],
        sports: {
          title: tile === 0 ? 'All Sport' : sportNames[tile],
          context: 'Browse matches and tournaments',
          image: sport === 'All' ? void 0 : shownFixtures[0]?.image,
        },
        leagues: shownLeagues[tile],
        highlights: replays[tile],
        reruns: replays[tile],
        champions: featured[tile],
        epg: guideProgram
          ? { title: guideProgram.title, detail: guideProgram.channel }
          : { ...tvGuide, context: 'Now and next on UEFA channels' },
        schedule: { title: schedules[tile], image: 'placeholder' },
        packages: deals[tile],
        related: related[tile],
        top: { title: 'Back to Top' },
        clubs: { title: clubs[tile], context: 'Football Club' },
        nba: { title: nbaTeams[tile], context: 'NBA Team' },
      }[row] ??
      fixtures[0])
  useEffect(() => {
    if (dialog) closeButton.current?.focus({ preventScroll: true })
  }, [dialog, watching])
  function focusItem(id) {
    page.current
      ?.querySelector('[data-remote="' + id + '"]')
      ?.focus({ preventScroll: true })
  }
  function scrollToItem(event) {
    const item = event.target.closest('button[data-remote]')
    if (!item || item.dataset.remote.startsWith('nav-')) return
    setFocusedId(item.dataset.remote)
    if (item.dataset.remote === 'ad') setAdSeen(true)
    if (!view.current.contains(item)) {
      if (item.dataset.remote !== 'ad') view.current.scrollTop = 0
      return
    }
    const track = item.closest('.sports-track')
    if (track) {
      const { left, right } = item.getBoundingClientRect()
      const bounds = track.getBoundingClientRect()
      const scale =
        view.current.getBoundingClientRect().width / view.current.offsetWidth
      if (left < bounds.left + 6)
        track.scrollLeft -= (bounds.left + 6 - left) / scale
      if (right > bounds.right - 12)
        track.scrollLeft += (right - bounds.right + 12) / scale
    }
    const section = item.closest('.sports-rows > *')
    if (section) {
      const enteringUcl = section.classList.contains('sports-champions')
      if (enteringUcl && championsFocused) return
      const align = () => {
        if (document.activeElement !== item || !view.current) return
        const bounds = view.current.getBoundingClientRect()
        const scale = bounds.height / view.current.offsetHeight
        view.current.scrollBy({
          top: (section.getBoundingClientRect().top - bounds.top) / scale - 14,
          behavior: enteringUcl && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant',
        })
      }
      if (championsFocused) requestAnimationFrame(align)
      else align()
    }
  }
  function rowNavigation(row2, index) {
    const position2 = visibleRows.indexOf(row2)
    const up = visibleRows[position2 - 1]
    const down = visibleRows[position2 + 1]
    const categoryIndex = sportNames.indexOf(sport)
    const insertAd = sportsVersion === 'B' && row2 === 'live' && !adSeen
    return {
      ref: row2 + '-' + index === entryId ? primaryRef : void 0,
      'data-remote': row2 + '-' + index,
      'data-left': index > 0 ? row2 + '-' + (index - 1) : 'nav-3',
      'data-right':
        insertAd && index === adAfter
          ? 'ad'
          : index + 1 < itemCounts[row2]
            ? row2 + '-' + (index + 1)
            : void 0,
      'data-up': up
        ? up +
          '-' +
          (up === 'sports'
            ? categoryIndex
            : Math.min(index, itemCounts[up] - 1))
        : sportsVersion === 'B'
          ? void 0
          : 'hero',
      'data-down': down
        ? down + '-' + (down === 'sports' ? categoryIndex : 0)
        : void 0,
    }
  }
  function showDetails(item) {
    opener.current = adFocused
      ? 'live-' + (adAfter + 1)
      : document.activeElement?.dataset.remote
    setWatching(false)
    setDialog(item)
  }
  function closeDetails() {
    setDialog(null)
    window.requestAnimationFrame(() => focusItem(opener.current ?? entryId))
  }
  function chooseNavigation(index) {
    if (index === 1) onOpenHome()
    else if (index === 4) onBack()
    else if (index === 2)
      focusItem(
        featured.length ? 'epg-0' : liveFixtures.length ? 'live-0' : entryId,
      )
    else if (index === 3) focusItem(entryId)
    else if (index === 5)
      focusItem(
        shownFixtures.length
          ? 'highlights-0'
          : liveFixtures.length
            ? 'live-0'
            : entryId,
      )
    else
      showDetails({
        title: navigation[index],
        type: index === 0 ? 'search' : 'settings',
      })
  }
  function fixtureRail(row2, items, title, mode) {
    return h(
      ProjectedRail,
      { title },
      items.map((item, index) =>
        h(FixtureCard, {
          key: item.id,
          item,
          mode,
          navigationProps: rowNavigation(row2, index),
          onChoose:
            mode === 'live'
              ? (item2) =>
                  onOpenMatch(
                    row2 === 'live' && item2 === fixtures[1]
                      ? { ...item2, sponsoredPreview: true }
                      : item2,
                  )
              : (item2) => {
                  if (mode === 'highlights' || mode === 'reruns')
                    onOpenMatch({ ...item2, format: mode })
                  else showDetails(item2)
                },
        }),
      ),
    )
  }
  const heroNext = categoriesFirst
    ? 'sports-' + sportNames.indexOf(sport)
    : 'live-0'
  const liveRail =
    liveFixtures.length > 0 &&
    fixtureRail('live', liveFixtures, 'LIVE & Upcoming', 'live')
  const screen = h(
    'article',
    {
      ref: page,
      className: 'sports-main',
      'aria-label': 'Sports Main',
      'data-ad-after': adAfter,
      'data-ad-seen': adSeen,
      onFocus: scrollToItem,
    },
    h(
      'div',
      {
        className:
          'sports-hero' +
          (marketing ? ' sports-hero-marketing' : '') +
          (sectionBackground === 'champions' ? ' sports-hero-uefa' : '') +
          (packagesFocused ? ' sports-hero-packages' : '') +
          (teamFocused ? ' sports-hero-team' : ''),
        'aria-hidden': 'true',
      },
      h(
        'div',
        {
          key: sectionBackground ?? (marketing ? promotion.image : focusedId),
          className:
            'sports-focus-background sports-layout-' + ((tile || 0) % 3),
        },
        packagesFocused
          ? h(PackageBackdrop, null)
          : h(SportsImage, {
              name:
                sectionBackground === 'champions' ? 'trophy' : preview.image,
              className: premierLeagueAd ? 'sports-campaign-art' : void 0,
            }),
      ),
      !sectionBackground &&
        !preview.image &&
        h(SportsImage, { name: 'hero-mark', className: 'sports-hero-mark' }),
    ),
    h(
      'nav',
      { className: 'sports-sidebar', 'aria-label': 'TV navigation' },
      navigation.map((name, index) =>
        h(
          'button',
          {
            key: name,
            type: 'button',
            'aria-label': name,
            'aria-current': index === 3 ? 'page' : void 0,
            'data-remote': 'nav-' + index,
            'data-up': index > 0 ? 'nav-' + (index - 1) : void 0,
            'data-down':
              index + 1 < navigation.length ? 'nav-' + (index + 1) : void 0,
            'data-right': focusedId,
            onClick: () => chooseNavigation(index),
          },
          h(SportsImage, { name: name.toLowerCase().replace(' ', '-') }),
        ),
      ),
    ),
    h(
      'section',
      {
        className: 'sports-banner',
        'data-marketing': marketing,
        'aria-label': marketing
          ? 'Sports promotions'
          : 'Focused sports content',
      },
      premierLeagueAd && h(SportsCampaignPrices, null),
      h(
        'div',
        {
          className:
            'sports-focus-summary' +
            (fixtureFocused || replayFocused ? ' sports-fixture-preview' : ''),
        },
        fixtureFocused &&
          preview.league === 'UEFA Champions League' &&
          h('span', { className: 'sports-uefa-label' }, preview.league),
        adFocused && h('span', null, 'Sponsored'),
        h('h2', null, preview.title),
        fixtureFocused && h(FixturePreview, { item: preview }),
        replayFocused &&
          h(ReplayPreview, { item: preview, rerun: row === 'reruns' }),
        !fixtureFocused &&
          !replayFocused &&
          h(
            'p',
            null,
            [
              preview.detail ||
                preview.league ||
                preview.context ||
                preview.price ||
                preview.sport,
              preview.time,
            ]
              .filter(Boolean)
              .join(' · '),
          ),
      ),
      sportsVersion === 'B' &&
        h(
          'div',
          { className: 'sports-promo-controls', 'aria-hidden': !adFocused },
          h(
            'div',
            { className: 'sports-promo-actions' },
            h(
              'button',
              {
                type: 'button',
                className: 'sports-promo-subscribe',
                tabIndex: adFocused ? 0 : -1,
                'data-remote': 'ad',
                'data-left': 'live-' + adAfter,
                'data-right': 'live-' + (adAfter + 1),
                'data-down': 'sports-' + sportNames.indexOf(sport),
                onClick: () =>
                  showDetails({
                    title: promotion.title,
                    type: 'promotion',
                    price: promotion.offer,
                  }),
              },
              'Subscribe',
            ),
          ),
        ),
      sportsVersion !== 'B' &&
        h(
          'div',
          { className: 'sports-promo-controls', 'aria-hidden': !marketing },
          h(
            'div',
            { className: 'sports-promo-actions' },
            h(
              'button',
              {
                type: 'button',
                className: 'sports-promo-subscribe',
                ref: entryId === 'hero' ? primaryRef : void 0,
                tabIndex: marketing ? 0 : -1,
                'data-remote': 'hero',
                'data-left': 'nav-3',
                'data-right': 'hero-explore',
                'data-down': heroNext,
                onClick: () =>
                  showDetails({
                    title: promotion.title,
                    type: 'promotion',
                    price: promotion.offer,
                  }),
              },
              h(
                'svg',
                {
                  width: '32',
                  height: '32',
                  viewBox: '0 0 24 24',
                  fill: 'none',
                  stroke: 'currentColor',
                  strokeWidth: '2',
                  'aria-hidden': 'true',
                },
                h('path', { d: 'M3 8h18v13H3zM6 4h12m-7 8 5 3-5 3z' }),
              ),
              'Subscribe',
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'sports-promo-explore',
                tabIndex: marketing ? 0 : -1,
                'data-remote': 'hero-explore',
                'data-left': 'hero',
                'data-right': 'hero-slide-' + heroIndex,
                'data-down': heroNext,
                onClick: () => focusItem(heroNext),
              },
              h(
                'svg',
                {
                  width: '32',
                  height: '32',
                  viewBox: '0 0 24 24',
                  fill: 'none',
                  stroke: 'currentColor',
                  strokeWidth: '2',
                  'aria-hidden': 'true',
                },
                h('circle', { cx: '12', cy: '12', r: '9' }),
                h('path', { d: 'm15.5 8.5-2 5-5 2 2-5z' }),
              ),
              'Explore',
            ),
          ),
          h(Pagination, {
            items: promotions,
            selected: heroIndex,
            onSelect: setHeroIndex,
            navigationFor: (index) => ({
              tabIndex: marketing ? 0 : -1,
              'data-remote': 'hero-slide-' + index,
              'data-left':
                index > 0 ? 'hero-slide-' + (index - 1) : 'hero-explore',
              'data-right':
                index + 1 < promotions.length
                  ? 'hero-slide-' + (index + 1)
                  : void 0,
              'data-up': 'hero-explore',
              'data-down': heroNext,
            }),
          }),
        ),
    ),
    h(
      'div',
      { className: 'sports-scroll', ref: view },
      h(
        'div',
        { className: 'sports-rows' },
        !categoriesFirst && liveRail,
        h(
          ProjectedRail,
          { className: 'sports-chip-row' },
          sportNames.map((name, index) =>
            h(
              'button',
              {
                type: 'button',
                className: 'sports-category',
                key: name,
                ...rowNavigation('sports', index),
                'data-sport': name,
                'aria-pressed': sport === name,
                onFocus: () => setSport(name),
                onClick: (event) => event.currentTarget.focus(),
              },
              index > 0 && h(SportsImage, { name: 'category' }),
              name === 'All' ? 'All Sport' : name,
            ),
          ),
        ),
        categoriesFirst && liveRail,
        featured.length > 0 &&
          h(ChampionsRail, {
            items: featured,
            focused: sectionBackground === 'champions',
            navigationFor: (index) => rowNavigation('champions', index),
            onChoose: onOpenMatch,
          }),
        shownLeagues.length > 0 &&
          h(
            ProjectedRail,
            { title: 'League & Tournament' },
            shownLeagues.map((item, index) =>
              h(LogoCard, {
                key: item.id,
                item,
                navigationProps: rowNavigation('leagues', index),
                live: showLeagueLive && liveLeagueIds.includes(item.id),
                onChoose: (league) => onOpenLeague(league.id),
              }),
            ),
          ),
        guidePrograms.length > 0 &&
          h(TvGuideRail, {
            navigationFor: (index) => rowNavigation('epg', index),
            onChoose: showDetails,
          }),
        shownFixtures.length > 0 &&
          fixtureRail('highlights', replays, 'Highlight', 'highlights'),
        shownFixtures.length > 0 &&
          fixtureRail('reruns', replays, 'Rerun', 'reruns'),
        shownLeagueRails.map((rail) =>
          h(
            Fragment,
            { key: rail.id },
            fixtureRail(rail.id, rail.items, rail.title, rail.mode),
          ),
        ),
        showMatchSchedule &&
          h(
            ProjectedRail,
            { title: 'Match Schedule' },
            schedules.map((title, index) =>
              h(
                'button',
                {
                  key: title,
                  type: 'button',
                  className: 'sports-schedule-card',
                  ...rowNavigation('schedule', index),
                  onClick: (event) => onOpenMatchSchedule(event.currentTarget),
                },
                h(SportsImage, {
                  name: 'placeholder',
                  className: 'sports-schedule-art',
                }),
                h(SportsImage, {
                  name: 'image-mark',
                  className: 'sports-schedule-mark',
                }),
                h('span', null, title),
              ),
            ),
          ),
        h(HotDealsRail, {
          items: deals,
          focused: packagesFocused,
          navigationFor: (index) => rowNavigation('packages', index),
          onChoose: (item) =>
            item.type === 'package-list'
              ? onOpenDealsList()
              : showDetails(item),
        }),
        teamRows.map(([row2, title, names]) =>
          h(
            ProjectedRail,
            { key: row2, title },
            names.map((name, index) =>
              h(LogoCard, {
                key: name,
                item: { title: name },
                navigationProps: rowNavigation(row2, index),
                onChoose: (item) =>
                  onOpenTeam(item.title, row2 === 'nba' ? 'nba' : 'champions'),
              }),
            ),
          ),
        ),
        h(
          ProjectedRail,
          { title: 'Related Content' },
          related.map((item, index) =>
            h(
              'button',
              {
                className: 'sports-related-card',
                key: item.id,
                type: 'button',
                'aria-label': item.title,
                ...rowNavigation('related', index),
                onClick: () => onOpenMatch({ ...item, format: 'highlights' }),
              },
              h(SportsImage, { name: 'placeholder' }),
            ),
          ),
        ),
        h(
          'div',
          null,
          h(
            'button',
            {
              className: 'sports-back-to-top',
              type: 'button',
              ...rowNavigation('top', 0),
              onClick: () => {
                view.current.scrollTop = 0
                focusItem(entryId)
              },
            },
            'Back to Top',
          ),
        ),
      ),
    ),
  )
  if (!dialog || dialog.offer)
    return h(PackageOfferFlow, {
      active: Boolean(dialog?.offer),
      screen,
      onClose: (claimed) => {
        if (claimed === true) onClaimOffer()
        closeDetails()
      },
    })
  return h(
    CheckoutModal,
    {
      kind: 'confirm',
      title: watching ? 'Playback preview' : dialog.title,
      className: 'sports-details-modal',
      backdrop: screen,
      onKeyDown: (event) => {
        if (event.key === 'Escape') {
          event.preventDefault()
          event.stopPropagation()
          closeDetails()
        }
      },
    },
    dialog.image &&
      h(SportsImage, { name: dialog.image, className: 'sports-detail-art' }),
    dialog.type === 'guide'
      ? h(
          'ul',
          { className: 'sports-epg-list' },
          guidePrograms.map((program) =>
            h(
              'li',
              { key: program.id },
              h('strong', null, program.channel),
              ' · ',
              program.title,
              h('br', null),
              program.next.time,
              ' · ',
              program.next.title,
            ),
          ),
        )
      : h(
          'p',
          { className: 'checkout-instructions' },
          watching
            ? dialog.title
            : dialog.type === 'settings'
              ? 'The preview follows the focused card.'
              : dialog.type === 'search'
                ? 'Browse the sport categories to find matches and leagues.'
                : dialog.type === 'promotion'
                  ? [dialog.price, 'Sample offer for this prototype.']
                      .filter(Boolean)
                      .join(' · ')
                  : dialog.type === 'package'
                    ? dialog.price
                    : [dialog.league, dialog.time]
                        .filter(Boolean)
                        .join(' · ') || 'Explore more in the Sports hub.',
        ),
    h(
      'div',
      { className: 'checkout-actions' },
      h(
        'button',
        {
          className: 'checkout-cancel',
          type: 'button',
          ref: closeButton,
          onClick: closeDetails,
        },
        'Back',
      ),
      dialog.type === 'fixture' &&
        !watching &&
        h(
          'button',
          {
            className: 'checkout-primary',
            type: 'button',
            onClick: () => setWatching(true),
          },
          'Preview match',
        ),
    ),
  )
}
const championsMatches = [
  ['Bayern München vs Arsenal', 'Live now'],
  ['Real Madrid vs RB Leipzig', 'Live now'],
  ['Barcelona vs Inter', 'Starting soon', 'Bayern München vs Arsenal'],
  ['Liverpool vs Paris Saint-Germain', '21:00'],
  ['Dortmund vs Atlético Madrid', '21:30'],
  ['Benfica vs Monaco', '22:00'],
  ['Juventus vs PSV', '22:30'],
  ['Sporting CP vs Club Brugge', '23:00'],
]
export const tvGuidePrograms = championsMatches.slice(0, 4).map((_, index) => ({
  id: index,
  type: 'fixture',
  league: 'UEFA Champions League',
  title: [
    championsMatches[0][0],
    championsMatches[1][0],
    'UEFA Highlights',
    'UEFA Matchday Preview',
  ][index],
  time: 'Live now',
  channel: 'Channel ' + (501 + index),
  started: ['18:30', '19:00', '19:30', '20:00'][index],
  next: {
    title: championsMatches[index + 4][0],
    time: championsMatches[index + 4][1],
  },
}))
export const tvGuide = { title: 'TV Guide', type: 'guide' }
const bundesligaUpcoming = [
  'Leipzig vs Leverkusen',
  'Frankfurt vs Stuttgart',
  'Freiburg vs Mainz',
  'Wolfsburg vs Augsburg',
  'Werder Bremen vs Union Berlin',
  'Borussia Mönchengladbach vs Hoffenheim',
  'St. Pauli vs Hamburg',
]
export function leagueFixtures(league) {
  const samples =
    league.id === 'champions'
      ? championsMatches
      : fixtures
          .filter((item) => item.league === league.title)
          .map((item) => [item.title, item.time])
  const upcoming =
    league.id === 'bundesliga'
      ? bundesligaUpcoming
      : (
          leagueRails.find((rail) => rail.title === league.title + ' Upcoming')
            ?.items ?? []
        )
          .filter((item) => typeof item.id === 'number')
          .map((item) => item.title)
  const content = [
    ...samples,
    ...upcoming.map((title, index) => [
      title,
      index === 0 ? 'Starting soon' : '21:00',
    ]),
  ]
  while (content.length < 8) {
    const time = ['20:00', '21:00', '22:00', '23:00'][content.length % 4]
    content.push([league.title + ' · Event ' + (content.length + 1), time])
  }
  return content.map(([title, time, watchNow], id) => ({
    title,
    time,
    watchNow,
    id,
    league: league.title,
    type: 'fixture',
  }))
}
const teamSlug = (name) =>
  name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-$/, '')
export function getSportsTeam(id) {
  const names = [
    ...clubs,
    ...nbaTeams,
    ...leagues.flatMap((league) =>
      leagueFixtures(league)
        .filter((match) => match.title.includes(' vs '))
        .flatMap((match) => match.title.split(' vs ')),
    ),
  ]
  const title =
    names.find((name) => teamSlug(name) === id || name === id) ?? 'Real Madrid'
  return { title, id: teamSlug(title) }
}
function teamFixtures(team, league) {
  const existing = leagueFixtures(league).filter((match) =>
    match.title.split(' vs ').includes(team),
  )
  const opponents = league.sport === 'Basketball' ? nbaTeams : clubs
  const mock = opponents
    .filter(
      (name) =>
        name !== team &&
        !existing.some((match) => match.title.split(' vs ').includes(name)),
    )
    .slice(0, 5 - existing.length)
    .map((opponent, index) => ({
      title: team + ' vs ' + opponent,
      league: league.title,
      time: ['Live now', 'Starting soon', '21:00', '21:30', '23:00'][index],
    }))
  const schedule = [...existing, ...mock]
  const firstLive = schedule.findIndex((item) => item.time === 'Live now')
  if (firstLive < 0) return schedule
  return [
    schedule[firstLive],
    ...schedule
      .filter((_, index) => index !== firstLive)
      .map((item) =>
        item.time === 'Live now' ? { ...item, time: '22:00' } : item,
      ),
  ]
}
export function LeagueDetail(props) {
  return h(SportsDetail, { ...props })
}
export function TeamDetail(props) {
  return h(SportsDetail, { ...props, teamPage: true })
}
function detailSections(league, matches, teamPage) {
  const replays = fillFixtureRail(matches)
  const fixtureTeams = [
    ...new Set(
      matches.flatMap((item) =>
        item.title.includes(' vs ') ? item.title.split(' vs ') : [],
      ),
    ),
  ]
  const teamNames = league.sport === 'Basketball' ? nbaTeams : fixtureTeams
  const otherLeagues = leagues.filter((item) => item !== league)
  const featuredTeams =
    league.id === 'champions'
      ? ['Bayern München', 'Real Madrid', 'Barcelona']
      : fixtureTeams.slice(0, 2)
  const clubReplays = teamPage
    ? []
    : featuredTeams.flatMap((name, index) => {
        const id = 'club' + index
        const items = fillFixtureRail(
          matches.filter((item) => item.title.split(' vs ').includes(name)),
        )
        return [
          {
            id: id + 'Highlights',
            title: name + ' Highlights',
            items,
            mode: 'highlights',
          },
          { id: id + 'Reruns', title: name + ' Reruns', items, mode: 'reruns' },
        ]
      })
  return [
    { id: 'matches', title: 'LIVE & Upcoming', items: matches, mode: 'live' },
    {
      id: 'highlights',
      title: 'Highlight',
      items: replays,
      mode: 'highlights',
    },
    { id: 'reruns', title: 'Rerun', items: replays, mode: 'reruns' },
    ...(teamPage
      ? []
      : [
          {
            id: 'teams',
            title: 'Team',
            items: teamNames.map((title) => ({ title })),
          },
        ]),
    ...clubReplays,
    ...(teamPage
      ? []
      : [
          {
            id: 'moments',
            title: 'Moments of the Week',
            items: replays,
            mode: 'moments',
          },
        ]),
    { id: 'related', title: 'Related Content', items: replays },
    ...(teamPage
      ? []
      : [{ id: 'leagues', title: 'League & Tournament', items: otherLeagues }]),
  ].filter((section) => section.items.length)
}
export function mobileDetailRails(league, team) {
  const kinds = {
    live: 'live',
    highlights: 'highlight',
    reruns: 'landscape',
    moments: 'landscape',
  }
  const matches = team ? teamFixtures(team, league) : leagueFixtures(league)
  return detailSections(league, matches, Boolean(team)).map((row) => ({
    ...row,
    kind:
      kinds[row.mode] ??
      (row.id === 'teams'
        ? 'team'
        : row.id === 'leagues'
          ? 'leagues'
          : 'poster'),
  }))
}
const sportsRailTitles = {
  live: 'LIVE & Upcoming',
  sports: 'Sport Categories',
  leagues: 'League & Tournament',
  bundesligaLive: 'Bundesliga LIVE & Upcoming',
  highlights: 'Highlight',
  reruns: 'Rerun',
  champions: 'UEFA Champions League · LIVE & Upcoming',
  epg: 'TV Guide',
  schedule: 'Match Schedule',
  packages: 'Hot Deals',
  clubs: 'Football Club',
  nba: 'NBA Team',
  related: 'Related Content',
  ...Object.fromEntries(leagueRails.map(({ id, title }) => [id, title])),
}
export function mobileSportsRails(sport, showMatchSchedule) {
  const category = sport === 'Boxing' ? 'Thai Boxing' : sport
  const all = sport === 'All'
  const shown = all
    ? fixtures
    : fixtures.filter((item) => item.sport === category)
  const ucl = all || sport === 'Football'
  const replays = fillFixtureRail(shown)
  const content = {
    live: ['live', shown],
    sports: ['sports', sportNames],
    leagues: [
      'leagues',
      all ? leagues : leagues.filter((item) => item.sport === category),
    ],
    highlights: ['highlight', replays],
    reruns: ['landscape', replays],
    champions: ['ucl', ucl ? leagueFixtures(getSportsLeague('champions')) : []],
    epg: ['guide', ucl ? tvGuidePrograms : []],
    schedule: ['landscape', showMatchSchedule ? schedules : []],
    bundesligaLive: [
      'live',
      ucl ? leagueFixtures(getSportsLeague('bundesliga')) : [],
    ],
    packages: ['deals', [...packages, seeAllPackages]],
    clubs: ['team', all || sport === 'Football' ? clubs : []],
    nba: ['team', all || sport === 'Basketball' ? nbaTeams : []],
    related: ['poster', (shown.length ? shown : fixtures).slice(0, 8)],
    ...Object.fromEntries(
      leagueRails
        .filter((rail) => all || rail.sport === category)
        .map((rail) => [
          rail.id,
          [rail.mode === 'live' ? 'match' : 'highlight', rail.items],
        ]),
    ),
  }
  const order = sportsRows('A')
  return order
    .filter((id) => content[id]?.[1].length)
    .map((id) => ({
      id,
      title: sportsRailTitles[id],
      kind: content[id][0],
      items: content[id][1],
      mode:
        id === 'highlights' || id === 'reruns'
          ? id
          : leagueRails.find((rail) => rail.id === id)?.mode,
    }))
}
function moveRail(order, from, to) {
  const reordered = [...order]
  const [card] = reordered.splice(from, 1)
  reordered.splice(to, 0, card)
  return reordered
}
export function SportsRailComparison({
  league: leagueId,
  team: teamId,
  homeRailTitles,
  showMatchSchedule,
  mobile,
  sportsVersion,
}) {
  const [orders, setOrders] = useState({})
  const [dropTarget, setDropTarget] = useState(null)
  const dragged = useRef(null)
  const league = getSportsLeague(leagueId)
  const team = getSportsTeam(teamId).title
  const columns = [
    ['Home', 'TV Home', homeRailTitles],
    [
      'Sports Main',
      'All Sport',
      mobile
        ? mobileSportsRails('All', showMatchSchedule).map((row) => row.title)
        : sportsRows(sportsVersion)
            .filter(
              (id) =>
                sportsRailTitles[id] &&
                (id !== 'schedule' || showMatchSchedule),
            )
            .map((id) => sportsRailTitles[id]),
    ],
    [
      'League Detail',
      league.title,
      detailSections(league, leagueFixtures(league), false).map(
        (section) => section.title,
      ),
    ],
    [
      'Team Detail',
      team,
      detailSections(league, teamFixtures(team, league), true).map(
        (section) => section.title,
      ),
    ],
  ]
  return h(
    'section',
    {
      className: 'sports-ia',
      id: 'sports-ia',
      'aria-label': 'Sports rail comparison',
    },
    columns.map(([screen, context, defaults]) => {
      const column =
        screen +
        ':' +
        context +
        (screen === 'Home'
          ? ':' + defaults.length
          : screen === 'Sports Main'
            ? ':' + defaults.length
            : '')
      const defaultOrder = defaults.map((_, index) => index)
      const order = orders[column] ?? defaultOrder
      const reorder = (from, to) =>
        setOrders((current) => ({
          ...current,
          [column]: moveRail(current[column] ?? defaultOrder, from, to),
        }))
      return h(
        'div',
        { key: column },
        h(
          'div',
          { className: 'sports-ia-column-heading' },
          h('h3', null, screen),
          h(
            'button',
            {
              type: 'button',
              className: 'outline',
              'aria-label': 'Reset order for ' + screen,
              disabled: !orders[column],
              onClick: () =>
                setOrders((current) => {
                  const next = { ...current }
                  delete next[column]
                  return next
                }),
            },
            'Reset order',
          ),
        ),
        h('p', null, context),
        h(
          'ol',
          null,
          order.map((card, index) => {
            const title = defaults[card]
            const kind = /upcoming/i.test(title)
              ? 'live'
              : /highlight|moments/i.test(title)
                ? 'highlight'
                : /rerun/i.test(title)
                  ? 'rerun'
                  : /team|club|league/i.test(title)
                    ? 'group'
                    : 'other'
            return h(
              'li',
              {
                key: card,
                draggable: true,
                'data-drop-target':
                  dropTarget?.column === column && dropTarget.index === index,
                onDragStart: (event) => {
                  dragged.current = { column, index }
                  event.dataTransfer.effectAllowed = 'move'
                  event.dataTransfer.setData('text/plain', title)
                },
                onDragOver: (event) => {
                  if (dragged.current?.column !== column) return
                  event.preventDefault()
                  event.dataTransfer.dropEffect = 'move'
                  setDropTarget((current) =>
                    current?.column === column && current.index === index
                      ? current
                      : { column, index },
                  )
                },
                onDragLeave: () =>
                  setDropTarget((current) =>
                    current?.column === column && current.index === index
                      ? null
                      : current,
                  ),
                onDrop: (event) => {
                  if (dragged.current?.column !== column) return
                  event.preventDefault()
                  reorder(dragged.current.index, index)
                  dragged.current = null
                  setDropTarget(null)
                },
                onDragEnd: () => {
                  dragged.current = null
                  setDropTarget(null)
                },
              },
              h('span', {
                className: 'sports-ia-dot',
                'data-kind': kind,
                'aria-hidden': 'true',
              }),
              h('span', null, title),
              h(
                'div',
                { className: 'sports-ia-move' },
                h(
                  'button',
                  {
                    type: 'button',
                    'aria-label': 'Move ' + title + ' up',
                    disabled: index === 0,
                    onClick: () => reorder(index, index - 1),
                  },
                  '↑',
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    'aria-label': 'Move ' + title + ' down',
                    disabled: index === order.length - 1,
                    onClick: () => reorder(index, index + 1),
                  },
                  '↓',
                ),
              ),
            )
          }),
        ),
      )
    }),
  )
}
function SportsDetail({
  league: leagueId,
  team: teamId,
  teamPage,
  primaryRef,
  onBack,
  onOpenLeague,
  onOpenTeam,
  onOpenMatch,
}) {
  const league = getSportsLeague(leagueId)
  const team = teamPage ? getSportsTeam(teamId).title : null
  const title = team ?? league.title
  const matches = team ? teamFixtures(team, league) : leagueFixtures(league)
  const introFocus = 'league-explore'
  const exploreTitle = !teamPage && league.id === 'champions' ? 'UEFA' : title
  const [focusedCard, setFocusedCard] = useState(introFocus)
  const view = useRef(null)
  const sections = detailSections(league, matches, teamPage)
  const [focusedRow, focusedIndex] = focusedCard.split('-')
  const tile = Number(focusedIndex) || 0
  const showingIntro =
    focusedCard === 'league-back' || focusedCard === 'league-explore'
  const sectionIndex = sections.findIndex(
    (section) => section.id === focusedRow,
  )
  const focusedSection = sections[sectionIndex]
  const selected = focusedSection?.items[tile]
  const replayFocused =
    ['highlights', 'reruns', 'moments'].includes(focusedSection?.mode) ||
    focusedRow === 'related'
  const backgroundIndex = Math.max(0, sectionIndex) + tile
  const description = team
    ? 'Follow ' +
      team +
      ' for live matches, upcoming fixtures, highlights and full replays.'
    : league.id === 'champions'
      ? 'Follow Europe’s top clubs through live matches, upcoming fixtures, highlights and full replays.'
      : 'Explore live matches, upcoming fixtures, highlights and replays from ' +
        league.title +
        '.'
  const backgrounds =
    league.sport === 'Basketball'
      ? ['basketball']
      : league.sport === 'Football'
        ? ['football', 'trophy']
        : ['placeholder', league.image ?? 'placeholder']
  const focusedLeague = focusedRow === 'leagues' ? selected : null
  const artwork = showingIntro
    ? teamPage
      ? 'placeholder'
      : league.id === 'champions'
        ? 'trophy'
        : (league.image ?? 'placeholder')
    : (focusedLeague?.image ??
      backgrounds[backgroundIndex % backgrounds.length])
  const hasPhoto =
    artwork === 'football' || artwork === 'basketball' || artwork === 'trophy'
  function navigationFor(row, index) {
    const current = sections[row]
    const previous = sections[row - 1]
    const next = sections[row + 1]
    return {
      'data-remote': current.id + '-' + index,
      'data-left': index ? current.id + '-' + (index - 1) : void 0,
      'data-right':
        index + 1 < current.items.length
          ? current.id + '-' + (index + 1)
          : void 0,
      'data-up': previous
        ? previous.id + '-' + Math.min(index, previous.items.length - 1)
        : introFocus,
      'data-down': next ? next.id + '-0' : void 0,
    }
  }
  function followFocus(event) {
    const item = event.target.closest('[data-remote]')
    const viewport = view.current
    if (!item || !viewport) return
    if (
      item.dataset.remote === 'league-back' ||
      item.dataset.remote === 'league-explore'
    ) {
      setFocusedCard(item.dataset.remote)
      viewport.scrollTop = 0
      return
    }
    const bounds = viewport.getBoundingClientRect()
    const rect = item.getBoundingClientRect()
    const scale = bounds.height / viewport.clientHeight
    setFocusedCard(item.dataset.remote)
    const track = item.closest('.sports-track')
    if (track) {
      const trackBounds = track.getBoundingClientRect()
      if (rect.left < trackBounds.left + 6 * scale)
        track.scrollLeft += (rect.left - trackBounds.left) / scale - 12
      if (rect.right > trackBounds.right - 8 * scale)
        track.scrollLeft += (rect.right - trackBounds.right) / scale + 16
    }
    const rail = item.closest('.sports-rail')
    if (rail)
      viewport.scrollTop +=
        (rail.getBoundingClientRect().top - bounds.top) / scale - 14
  }
  function focusCard(id) {
    view.current?.parentElement
      .querySelector('[data-remote="' + id + '"]')
      ?.focus({ preventScroll: true })
  }
  const page = h(
    'article',
    {
      className: 'sports-main league-detail',
      'data-intro-peek': showingIntro,
      'aria-label': title,
      onFocus: followFocus,
    },
    h(
      'div',
      { className: 'league-backdrop', 'aria-hidden': 'true' },
      h(SportsImage, { name: 'placeholder', className: 'league-hero-art' }),
      artwork !== 'placeholder' &&
        h(
          'div',
          {
            key: focusedCard,
            className: 'league-art-swap sports-layout-' + (backgroundIndex % 3),
          },
          h(SportsImage, {
            name: artwork,
            className: hasPhoto
              ? 'league-action-photo'
              : 'league-backdrop-logo',
          }),
        ),
    ),
    h(
      'header',
      { className: 'league-header' },
      h(
        'button',
        {
          type: 'button',
          'aria-label': teamPage ? 'Back from Team Detail' : 'Back to Sports',
          'data-remote': 'league-back',
          'data-down': introFocus,
          onClick: onBack,
        },
        h(SportsImage, { name: 'league-back-button' }),
        h(SportsImage, { name: 'league-back-icon' }),
      ),
      h('h1', null, title),
    ),
    h(
      'section',
      {
        className: 'league-hero',
        'aria-label': showingIntro
          ? teamPage
            ? 'Team information'
            : 'League information'
          : 'Featured fixture',
      },
      showingIntro
        ? h(
            'div',
            { className: 'league-intro' },
            h('h2', null, title),
            h('p', null, description),
          )
        : selected &&
            h(
              'div',
              {
                className:
                  'sports-focus-summary sports-fixture-preview league-fixture-preview',
              },
              h('h2', null, selected.title),
              focusedRow === 'matches'
                ? h(FixturePreview, { item: selected })
                : replayFocused
                  ? h(ReplayPreview, {
                      item: { ...selected, sport: league.sport },
                      rerun: focusedSection.mode === 'reruns',
                    })
                  : h('p', null, selected.sport ?? league.title),
            ),
      h(
        'button',
        {
          type: 'button',
          className: 'league-explore sports-promo-subscribe',
          ref: primaryRef,
          'data-remote': 'league-explore',
          'data-up': 'league-back',
          'data-down': 'matches-0',
          tabIndex: showingIntro ? 0 : -1,
          'data-visible': showingIntro,
          onClick: () => focusCard('matches-0'),
        },
        'Explore ',
        exploreTitle,
      ),
    ),
    h(
      'div',
      { className: 'league-scroll', ref: view },
      h(
        'div',
        { className: 'league-rows' },
        sections.map(({ id, items, mode, title: title2 }, row) =>
          h(
            ProjectedRail,
            { key: id, title: title2 },
            items.map((item, index) =>
              mode
                ? h(FixtureCard, {
                    key: index,
                    item,
                    mode,
                    navigationProps: navigationFor(row, index),
                    onChoose:
                      id === 'matches'
                        ? onOpenMatch
                        : (item2) => {
                            onOpenMatch({
                              ...item2,
                              format: mode === 'moments' ? 'highlights' : mode,
                            })
                          },
                  })
                : id === 'related'
                  ? h(
                      'button',
                      {
                        className: 'sports-related-card',
                        key: index,
                        type: 'button',
                        'aria-label': item.title,
                        ...navigationFor(row, index),
                        onClick: () =>
                          onOpenMatch({ ...item, format: 'highlights' }),
                      },
                      h(SportsImage, { name: 'placeholder' }),
                    )
                  : h(LogoCard, {
                      key: item.title,
                      item,
                      navigationProps: navigationFor(row, index),
                      onChoose:
                        id === 'leagues'
                          ? (next) => onOpenLeague(next.id)
                          : (next) => onOpenTeam(next.title, league.id),
                    }),
            ),
          ),
        ),
      ),
    ),
  )
  return page
}
export function MatchSchedule({ primaryRef, onBack, isTV }) {
  if (!isTV)
    return h(
      'article',
      { className: 'mobile-home', 'aria-label': 'Match Schedule' },
      h(
        'header',
        { className: 'mobile-league-header' },
        h(
          'button',
          {
            type: 'button',
            className: 'mobile-league-back',
            'aria-label': 'Back to Sports',
            onClick: onBack,
          },
          h(SportsImage, { name: 'league-back-icon' }),
        ),
        h('h1', null, 'Match Schedule'),
      ),
    )
  return h(
    'article',
    { className: 'sports-main sports-schedule-page' },
    h(
      'button',
      {
        type: 'button',
        ref: primaryRef,
        'data-remote': 'schedule-back',
        'aria-label': 'Back to Sports',
        onClick: onBack,
      },
      h(SportsImage, { name: 'league-back-icon' }),
    ),
    h('h1', null, 'Match Schedule'),
  )
}
