import {
  h,
  Fragment,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from './dom.js'
import {
  getSportsLeague,
  getSportsTeam,
  leagueFixtures,
  liveLeagueIds,
  mobileDetailRails,
  mobileSportsRails,
  packages,
  promotions,
  seeAllPackages,
  SportsCampaignPrices,
  SportsImage,
} from './SportsMain.js'
import { relatedMatchFixtures, sampleMatch } from './MatchDetail.js'
import LivePreviewPlayer from './LivePreviewPlayer.js'
const offer = packages[0]
const offerTitle = offer.title + ' · ' + offer.price
const sportsSlides = promotions.map((promotion) => promotion.title)
const heroSlides = [
  'Godzilla vs Kong',
  offerTitle,
  'UEFA Champions League',
  'Short Drama',
]
const uclMatches = leagueFixtures(getSportsLeague('champions'))
const placeholders = (label, count = 6) =>
  Array.from({ length: count }, (_, index) => label + ' ' + (index + 1))
const liveMatches = [
  ['Liverpool vs Bournemouth', 'Premier League'],
  ['Chelsea vs Djurgården', 'UEFA Conference League'],
  ['Barcelona vs Inter', 'UEFA Champions League'],
].map(([title, league]) => ({
  title,
  league,
  time: 'Live now',
  date: '16 Aug 2025',
}))
const upcomingMatches = [
  {
    title: 'Chelsea vs Tottenham Hotspur',
    league: 'Premier League',
    time: 'Starting soon',
    date: 'Today 16:00',
  },
  {
    title: 'Songkhla FC vs Pattani FC',
    league: 'Thai League 3',
    time: '21:00',
  },
  { title: 'Liverpool vs Arsenal', league: 'Premier League', time: '22:00' },
]
const reminders = [
  {
    title: 'เช้านี้...ที่หมอชิต',
    time: 'Starting soon',
    date: 'Today 16:00',
  },
  { title: 'เปิดบ้าน', time: '18:00' },
  { title: 'EPL 2025/26 Season', time: '21:00' },
]
const channels = ['ช่อง 3 HD', 'ช่อง 7 HD', 'ไทยรัฐ TV 32', 'MONO29']
const premiumChannels = [
  'HBO',
  'MONO29 Music Station',
  'Cartoon Network',
  'AXN',
]
export const mobileRows = [
  {
    title: 'ที่เพิ่งรับชมล่าสุด',
    kind: 'channel',
    items: premiumChannels,
  },
  {
    title: 'ฟุตบอลถ่ายทอดสด',
    kind: 'live',
    items: liveMatches,
  },
  {
    title: 'League & Tournament',
    kind: 'leagues',
    items: ['premier-league', 'thai', 'chang-fa-cup', 'champions'].map(
      getSportsLeague,
    ),
  },
  {
    title: 'ดูบอลสดฟรี',
    kind: 'channel',
    items: channels,
  },
  {
    title: 'เตรียมตัวให้พร้อม แมตช์เหล่านี้กำลังจะเริ่ม',
    kind: 'match',
    items: upcomingMatches,
  },
  { title: 'Reminder List', kind: 'reminder', items: reminders },
  {
    title: 'UEFA Champions League · LIVE & Upcoming',
    kind: 'ucl',
    items: uclMatches,
  },
  {
    title: 'ละครแนะนำของ Free flow',
    kind: 'poster',
    items: placeholders('Free flow'),
  },
  {
    title: 'ฮอทดีล',
    kind: 'landscape',
    items: [offer, ...placeholders('Hot Deal'), seeAllPackages],
  },
  {
    title: 'พรีเมียมทีวี',
    kind: 'channel',
    items: premiumChannels,
  },
  {
    title: 'เรื่องจากคุณหมอ ดราม่า โรแมนติก',
    kind: 'poster',
    items: placeholders('เรื่องแนะนำ'),
  },
  {
    title: 'รับชมซีรีส์แสนสนุกบน MONOMAX',
    kind: 'poster',
    items: placeholders('MONOMAX'),
  },
  {
    title: 'ฟินกับหนังและซีรีส์บน HBO MAX',
    kind: 'poster',
    items: placeholders('HBO Max'),
  },
  {
    title: 'การ์ตูน',
    kind: 'poster',
    items: placeholders('การ์ตูน'),
  },
  { title: 'Action', kind: 'poster', items: placeholders('Action') },
]
const categories = [
  ['All Channels', 'channel'],
  ['Sports', 'live'],
  ['Movies', 'poster'],
  ['More', 'leagues'],
]
function MobileFixtureCard({ item, reminder, onChoose }) {
  const live = item.time === 'Live now'
  const date =
    item.date ??
    (live
      ? 'Today'
      : 'Today ' + (item.time === 'Starting soon' ? '22:00' : item.time))
  return h(
    'button',
    {
      type: 'button',
      className: 'mobile-fixture-card',
      onClick: (event) => onChoose(item, event.currentTarget),
    },
    h(
      'span',
      { className: 'mobile-fixture-media' },
      h(SportsImage, { name: 'placeholder', className: 'mobile-fixture-art' }),
      h(SportsImage, { name: 'premium', className: 'mobile-fixture-premium' }),
      h(SportsImage, {
        name: 'placeholder',
        className: 'mobile-fixture-channel',
      }),
      live
        ? h(
            'span',
            { className: 'mobile-fixture-live', 'aria-label': 'LIVE' },
            h(SportsImage, { name: 'live' }),
          )
        : h(
            'span',
            { className: 'mobile-fixture-time' },
            item.time === 'Starting soon'
              ? h(
                  Fragment,
                  null,
                  'เริ่มใน ',
                  h('b', null, '04'),
                  ' : ',
                  h('b', null, '59'),
                  ' : ',
                  h('b', null, '59'),
                )
              : date,
          ),
    ),
    h('strong', null, item.title),
    h(
      'span',
      { className: 'mobile-fixture-date' },
      date,
      reminder &&
        h(
          'span',
          {
            'aria-label': 'ตั้งเตือนแล้ว',
          },
          '🔔',
        ),
    ),
  )
}
export function MobileSports(props) {
  return h(MobileHome, { ...props, sports: true })
}
export function MobileLeagueDetail(props) {
  return h(MobileHome, {
    ...props,
    sports: true,
    leagueDetail: getSportsLeague(props.league),
  })
}
export function MobileTeamDetail(props) {
  return h(MobileHome, {
    ...props,
    sports: true,
    leagueDetail: getSportsLeague(props.league),
    teamDetail: getSportsTeam(props.team),
  })
}
export function MobileMatchDetail(props) {
  return h(MobileHome, {
    ...props,
    sports: true,
    matchDetail: props.match ?? sampleMatch,
  })
}
export default function MobileHome({
  offerClaimed,
  onClaimOffer,
  sports = false,
  leagueDetail,
  teamDetail,
  matchDetail,
  onBack,
  onOpenLeague,
  onOpenTeam,
  onOpenMatch,
  onOpenSports,
  onOpenHome,
  onOpenMobilePackages,
  onOpenMobilePlayerPackages,
  onOpenMobileDeals,
  onOpenMatchSchedule,
  onLandscapeChange,
  showMatchSchedule,
  showLeagueLive,
  returnPosition,
}) {
  const [player, setPlayer] = useState(
    returnPosition?.id === 'preview-more'
      ? 'offers'
      : matchDetail?.openLive
        ? 'preview'
        : null,
  )
  const [selection, setSelection] = useState(null)
  const [slide, setSlide] = useState(0)
  const [saved, setSaved] = useState([])
  const [claimStep, setClaimStep] = useState(null)
  const [code, setCode] = useState('')
  const [toast, setToast] = useState(false)
  const [sport, setSport] = useState(returnPosition?.sport ?? 'All')
  const [menu, setMenu] = useState(sports ? 'Sports' : 'All Channels')
  const slides = sports
    ? sportsSlides
    : offerClaimed
      ? heroSlides.filter((title) => title !== offerTitle)
      : heroSlides
  const [reminded, setReminded] = useState(false)
  const replayLabel =
    matchDetail?.format === 'highlights'
      ? 'Highlight'
      : matchDetail?.format === 'reruns'
        ? 'Rerun'
        : null
  const matchLive = !replayLabel && matchDetail?.time === 'Live now'
  const watchNow = replayLabel ? null : matchDetail?.watchNow
  const replayKey = matchDetail?.title + ':' + matchDetail?.format
  const rails = matchDetail
    ? [
        {
          id: 'matches',
          title: 'LIVE & Upcoming Match',
          kind: 'live',
          items: relatedMatchFixtures(matchDetail),
        },
        {
          id: 'highlights',
          title: 'Highlight',
          kind: 'highlight',
          mode: 'highlights',
          items: [matchDetail],
        },
        {
          id: 'reruns',
          title: 'Rerun',
          kind: 'landscape',
          mode: 'reruns',
          items: [matchDetail],
        },
      ]
    : leagueDetail
      ? mobileDetailRails(leagueDetail, teamDetail?.title)
      : sports
        ? mobileSportsRails(sport, showMatchSchedule)
        : mobileRows
  const detailTitle =
    matchDetail?.title ?? teamDetail?.title ?? leagueDetail?.title
  const featured = slides[slide]
  const isSaved = saved.includes(featured)
  const promotion = sports && !detailTitle ? promotions[slide] : null
  const feed = useRef(null)
  const confirm = useRef(null)
  const claimSource = useRef(null)
  useLayoutEffect(() => {
    if (!feed.current || returnPosition?.feedTop == null) return
    const rail = [...feed.current.querySelectorAll('[data-mobile-rail]')].find(
      (element) => element.dataset.mobileRail === returnPosition.mobileRail,
    )
    const track = rail?.querySelector('.mobile-home-track')
    if (track) track.scrollLeft = returnPosition.trackLeft ?? 0
    feed.current.scrollTop = returnPosition.feedTop
    track?.children[returnPosition.mobileCard]?.focus({ preventScroll: true })
  }, [returnPosition, player])
  useEffect(() => {
    if (code.length === 4) confirm.current?.focus({ preventScroll: true })
  }, [code.length])
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(false), 4e3)
    return () => window.clearTimeout(timer)
  }, [toast])
  function openClaim(event) {
    claimSource.current = event.currentTarget
    setCode('')
    setClaimStep('otp')
  }
  function confirmClaim(event) {
    event.preventDefault()
    if (code.length !== 4) return
    onClaimOffer()
    setSlide(0)
    setClaimStep(null)
    setToast(true)
  }
  function cancelClaim() {
    setClaimStep(null)
    requestAnimationFrame(() =>
      claimSource.current?.focus({ preventScroll: true }),
    )
  }
  if (player && matchDetail)
    return h(LivePreviewPlayer, {
      mobile: true,
      onLandscapeChange,
      title: watchNow ?? matchDetail.title,
      playbackLabel:
        replayLabel ?? (matchLive || watchNow ? 'LIVE' : matchDetail.league),
      sponsored: matchLive && matchDetail.sponsoredPreview,
      skipPreview: player === 'access',
      initialOffers: player === 'offers',
      onBack: matchDetail.openLive ? onBack : () => setPlayer(null),
      offerClaimed,
      onClaimOffer,
      onOpenDealsList: (event) =>
        onOpenMobilePlayerPackages(event.currentTarget),
    })
  return h(
    'article',
    {
      className: 'mobile-home',
      'data-home-landing': !sports && !detailTitle,
      'aria-label': matchDetail
        ? 'Mobile Match Detail'
        : teamDetail
          ? 'Mobile Team Detail'
          : leagueDetail
            ? 'Mobile League Detail'
            : sports
              ? 'Mobile Sports'
              : 'Mobile Home',
    },
    h(
      'div',
      { className: 'mobile-home-feed', ref: feed, inert: Boolean(claimStep) },
      detailTitle
        ? h(
            'header',
            { className: 'mobile-league-header' },
            h(
              'button',
              {
                type: 'button',
                className: 'mobile-league-back',
                'aria-label': 'Back',
                onClick: onBack,
              },
              h(SportsImage, { name: 'league-back-icon' }),
            ),
            h('strong', null, detailTitle),
          )
        : h(
            'header',
            { className: 'mobile-home-header' },
            !sports && h(
              'div',
              { className: 'mobile-home-status', 'aria-hidden': 'true' },
              h('span', null, '9:30'),
              h('span', { className: 'mobile-home-camera' }),
              h('span', null, '◢ ▮'),
            ),
            h(
              'div',
              { className: 'mobile-home-top' },
              h('strong', null, !sports && h('span', { 'aria-hidden': 'true' }, '▷ '), 'AIS PLAY'),
              h(
                'div',
                { className: 'mobile-home-tools' },
                [
                  ['Cast', '▱'],
                  ['Messages', '✉'],
                  ['Search', '⌕'],
                ].map(([label, icon]) =>
                  h(
                    'button',
                    {
                      type: 'button',
                      key: label,
                      'aria-label': label,
                      onClick: () => setSelection(label),
                    },
                    h('span', { 'aria-hidden': 'true' }, icon),
                  ),
                ),
              ),
            ),
            h(
              'nav',
              { 'aria-label': 'Browse Home' },
              categories.map(([label, kind]) =>
                h(
                  'button',
                  {
                    type: 'button',
                    key: label,
                    'aria-current': menu === label ? 'page' : void 0,
                    onClick: () => {
                      setMenu(label)
                      if (label === 'Sports' && !sports) onOpenSports()
                      else if (label === 'All Channels' && sports) onOpenHome()
                      else
                        feed.current
                          .querySelector('[data-kind="' + kind + '"]')
                          ?.scrollIntoView({ block: 'nearest' })
                    },
                  },
                  label,
                ),
              ),
            ),
          ),
      matchDetail
        ? h(
            'section',
            {
              className: 'mobile-match-hero',
              'aria-label': 'Match information',
            },
            h(SportsImage, {
              name: 'placeholder',
              className: 'mobile-match-art',
            }),
            h(
              'div',
              { className: 'mobile-match-info' },
              h('h1', null, matchDetail.title),
              h('p', null, matchDetail.league, ' · ช่อง 501: Monomax1'),
              h(
                'strong',
                null,
                replayLabel ??
                  (matchLive
                    ? 'LIVE'
                    : matchDetail.time === 'Starting soon'
                      ? 'Upcoming · Starting soon' +
                        (matchDetail.date ? ' · ' + matchDetail.date : '')
                      : 'Upcoming · ' +
                        (matchDetail.date ?? 'Today ' + matchDetail.time)),
              ),
              watchNow && h('p', null, 'Now on this channel: ', watchNow),
              h(
                'div',
                { className: 'mobile-match-actions' },
                h(
                  'button',
                  {
                    type: 'button',
                    onClick: () =>
                      setPlayer(matchLive || watchNow ? 'preview' : 'access'),
                  },
                  matchLive ? 'Watch Live' : watchNow ? 'Watch' : 'Get Access',
                ),
                replayLabel &&
                  h(
                    'button',
                    {
                      type: 'button',
                      'aria-pressed': saved.includes(replayKey),
                      onClick: () =>
                        setSaved((items) =>
                          items.includes(replayKey)
                            ? items.filter((item) => item !== replayKey)
                            : [...items, replayKey],
                        ),
                    },
                    saved.includes(replayKey)
                      ? 'Added to My List'
                      : 'Add to My List',
                  ),
                !matchLive &&
                  !replayLabel &&
                  h(
                    'button',
                    {
                      type: 'button',
                      'aria-pressed': reminded,
                      onClick: () => setReminded((value) => !value),
                    },
                    reminded ? 'Reminder Set' : 'Set Reminder',
                  ),
              ),
            ),
          )
        : leagueDetail
          ? h(
              'section',
              {
                className: 'mobile-league-hero',
                'aria-label': teamDetail
                  ? 'Team information'
                  : 'League information',
              },
              (teamDetail || leagueDetail.id === 'champions') &&
                h(SportsImage, {
                  name: teamDetail ? 'placeholder' : 'trophy',
                  className: 'mobile-ucl-art',
                }),
              h(
                'div',
                { className: 'mobile-league-intro' },
                h('h1', null, detailTitle),
                h(
                  'p',
                  null,
                  teamDetail
                    ? 'Follow ' +
                        detailTitle +
                        ' for live matches, upcoming fixtures, highlights and replays.'
                    : 'Live matches, upcoming fixtures, highlights and replays',
                ),
              ),
            )
          : h(
              'section',
              {
                className: 'mobile-home-hero',
                'aria-label': 'Featured content',
                'data-sales': Boolean(promotion?.offer),
              },
              promotion &&
                h(SportsImage, {
                  name: promotion.image,
                  className: 'mobile-sports-promotion',
                }),
              promotion?.offer && h(SportsCampaignPrices, null),
              h(
                'div',
                { className: 'mobile-home-feature' },
                h('h1', null, featured),
                promotion && h('p', null, promotion.detail),
                promotion
                  ? h(
                      'div',
                      null,
                      promotion.offer &&
                        h(
                          'button',
                          { type: 'button', onClick: onOpenMobilePackages },
                          'Subscribe',
                        ),
                      h(
                        'button',
                        {
                          type: 'button',
                          onClick: () =>
                            feed.current
                              .querySelector('[data-kind="live"]')
                              ?.scrollIntoView({ block: 'start' }),
                        },
                        'Explore',
                      ),
                    )
                  : featured === offerTitle
                    ? h(
                        'div',
                        null,
                        h(
                          'button',
                          { type: 'button', onClick: openClaim },
                          'Redeem',
                        ),
                      )
                    : h(
                        'div',
                        null,
                        h(
                          'button',
                          {
                            type: 'button',
                            onClick: () => setSelection(featured),
                          },
                          h('span', { 'aria-hidden': 'true' }, '▶'),
                          h('span', null, 'เล่น'),
                        ),
                        h(
                          'button',
                          {
                            type: 'button',
                            'aria-pressed': isSaved,
                            onClick: () =>
                              setSaved((items) =>
                                isSaved
                                  ? items.filter((title) => title !== featured)
                                  : [...items, featured],
                              ),
                          },
                          h(
                            'span',
                            { 'aria-hidden': 'true' },
                            isSaved ? '✓' : '+',
                          ),
                          h(
                            'span',
                            null,
                            isSaved ? 'บันทึกแล้ว' : 'รายการของฉัน',
                          ),
                        ),
                      ),
              ),
              h(
                'div',
                {
                  className: 'mobile-home-pagination',
                  'aria-label': 'Featured items',
                },
                slides.map((title, index) =>
                  h(
                    'button',
                    {
                      type: 'button',
                      key: title,
                      'aria-label': title,
                      'aria-pressed': slide === index,
                      onClick: () => setSlide(index),
                    },
                    h('span', { 'aria-hidden': 'true' }),
                  ),
                ),
              ),
            ),
      rails.map(({ id, title, kind, mode, items }, row) =>
        h(
          'section',
          {
            className: 'mobile-home-rail',
            'data-kind': kind,
            'data-mobile-rail': id ?? row,
            key: id ?? row,
            'aria-label': title,
          },
          kind === 'ucl' &&
            h(SportsImage, { name: 'trophy', className: 'mobile-ucl-art' }),
          (sports || kind !== 'leagues') && h('h2', null, title),
          h(
            'div',
            { className: 'mobile-home-track' },
            items
              .filter((item) => !offerClaimed || item !== offer)
              .map((item) => {
                if (['live', 'match', 'reminder', 'ucl'].includes(kind))
                  return h(MobileFixtureCard, {
                    key: item.title,
                    item,
                    reminder: kind === 'reminder',
                    onChoose: (fixture, button) => {
                      if (kind !== 'reminder') {
                        const sponsoredPreview =
                          id === 'live' &&
                          items[1] === fixture &&
                          fixture.time === 'Live now'
                        onOpenMatch(
                          sponsoredPreview
                            ? { ...fixture, sponsoredPreview }
                            : fixture,
                          button,
                        )
                      } else setSelection(fixture.title)
                    },
                  })
                const label =
                  item === 'All'
                    ? 'All Sport'
                    : typeof item === 'string'
                      ? item
                      : item.title
                const textTile = kind === 'channel' || kind === 'sports'
                const imageOnly = ['highlight', 'team', 'leagues'].includes(kind)
                const liveLeague =
                  sports &&
                  showLeagueLive &&
                  kind === 'leagues' &&
                  liveLeagueIds.includes(item.id)
                return h(
                  'button',
                  {
                    type: 'button',
                    key: item.id ?? label,
                    'aria-label': liveLeague
                      ? label + ' · LIVE'
                      : imageOnly
                        ? label
                        : void 0,
                    'aria-pressed': kind === 'sports' ? item === sport : void 0,
                    'data-sport': kind === 'sports' ? item : void 0,
                    onClick: (event) => {
                      if (item === seeAllPackages)
                        onOpenMobileDeals(event.currentTarget)
                      else if (item === offer) openClaim(event)
                      else if (id === 'schedule')
                        onOpenMatchSchedule(event.currentTarget)
                      else if (kind === 'sports') setSport(item)
                      else if (mode === 'highlights' || mode === 'reruns')
                        onOpenMatch(
                          { ...item, format: mode },
                          event.currentTarget,
                        )
                      else if (kind === 'leagues')
                        onOpenLeague(item.id, event.currentTarget)
                      else if (leagueDetail && kind === 'team')
                        onOpenTeam(label, leagueDetail.id, event.currentTarget)
                      else setSelection(label)
                    },
                  },
                  h(
                    'span',
                    {
                      className: 'mobile-home-tile',
                      'aria-hidden': item !== offer,
                    },
                    kind === 'guide'
                      ? item.channel
                      : kind === 'leagues' && item.image
                        ? h(SportsImage, { name: item.image })
                        : textTile || item === seeAllPackages
                          ? label
                          : '▧',
                    liveLeague &&
                      h('small', { className: 'sports-league-live' }, 'LIVE'),
                    item === offer &&
                      h(
                        'span',
                        { className: 'mobile-home-offer-tag' },
                        offer.offer,
                      ),
                  ),
                  !imageOnly &&
                    (textTile
                      ? h('span', { className: 'mobile-home-sr' }, label)
                      : h('span', null, label)),
                  kind === 'guide' &&
                    h('small', null, 'Next: ', item.next.title),
                  item.price && h('small', null, item.price),
                )
              }),
          ),
        ),
      ),
    ),
    h(
      'nav',
      {
        className: 'mobile-home-bottom',
        'aria-label': 'Mobile navigation',
        inert: Boolean(claimStep),
      },
      ['Home', 'TV', 'My List', 'Settings'].map((label, index) =>
        h(
          'button',
          {
            type: 'button',
            key: label,
            'aria-current': index === 0 && !sports ? 'page' : void 0,
            onClick: () => {
              if (index === 0 && sports) onOpenHome()
              else if (index === 0) feed.current.scrollTo({ top: 0 })
              else if (index === 1)
                feed.current
                  .querySelector(
                    sports ? '[data-kind="live"]' : '[data-kind="channel"]',
                  )
                  .scrollIntoView({ block: 'nearest' })
              else
                setSelection(
                  label === 'My List' && saved.length
                    ? saved.join(' · ')
                    : label,
                )
            },
          },
          h(
            'span',
            { 'aria-hidden': 'true' },
            {
              Home: '⌂',
              TV: '▣',
              Shorts: 'ϟ',
              'My List': '▤',
              Settings: '⚙',
            }[label],
          ),
          h('span', null, label),
        ),
      ),
    ),
    selection &&
      h(
        'div',
        {
          className: 'mobile-home-selection',
          role: 'dialog',
          'aria-label': selection,
        },
        h('strong', null, selection),
        h(
          'button',
          {
            type: 'button',
            autoFocus: true,
            onClick: () => setSelection(null),
          },
          'ปิด',
        ),
      ),
    claimStep &&
      h(
        'div',
        {
          className: 'mobile-claim',
          role: 'dialog',
          'aria-modal': 'true',
          'aria-labelledby': 'mobile-claim-title',
          onKeyDown: (event) => {
            if (event.key === 'Escape') cancelClaim()
          },
        },
        h(
          'form',
          { className: 'mobile-claim-sheet', onSubmit: confirmClaim },
          h(
            'button',
            {
              className: 'mobile-claim-back',
              type: 'button',
              onClick: cancelClaim,
            },
            '‹ Back',
          ),
          h('h2', { id: 'mobile-claim-title' }, offer.title),
          h('p', null, 'ฟรี 3 เดือน หลังจากนั้น 99 บาท/เดือน จนกว่าจะยกเลิก'),
          h('label', { htmlFor: 'mobile-claim-code' }, 'กรอกรหัส OTP 4 หลัก'),
          h('input', {
            id: 'mobile-claim-code',
            autoFocus: true,
            inputMode: 'none',
            autoComplete: 'one-time-code',
            value: code,
            onChange: (event) =>
              setCode(event.target.value.replace(/[^0-9]/g, '').slice(0, 4)),
          }),
          h('small', null, 'เบอร์มือถือ 092-XXX-6953'),
          h(
            'button',
            {
              className: 'mobile-claim-confirm',
              type: 'submit',
              ref: confirm,
              disabled: code.length !== 4,
            },
            'ยืนยัน',
          ),
          h(
            'div',
            {
              className: 'mobile-claim-keys',
              role: 'group',
              'aria-label': 'แป้นตัวเลข OTP',
            },
            '1234567890'.split('').map((digit) =>
              h(
                'button',
                {
                  type: 'button',
                  key: digit,
                  onClick: () =>
                    setCode((value) => (value + digit).slice(0, 4)),
                },
                digit,
              ),
            ),
            h(
              'button',
              {
                type: 'button',
                'aria-label': 'ลบตัวเลข',
                onClick: () => setCode((value) => value.slice(0, -1)),
              },
              '⌫',
            ),
          ),
        ),
      ),
    toast &&
      h(
        'div',
        { className: 'mobile-claim-toast', role: 'status' },
        h('strong', null, '✓ เปิดใช้งานแพ็กเกจสำเร็จ'),
        h('span', null, 'รับชม PLAY Premium ฟรี 3 เดือน'),
      ),
  )
}
