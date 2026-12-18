import {
  h,
  Fragment,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from './dom.js'
import { MobileRedeem } from './Checkout.js'
import { PackageOfferFlow, packages, SportsImage } from './SportsMain.js'
const previewSeconds = 5
const options = [
  {
    id: 'offer',
    label: 'Free 3 months · AIS Postpaid',
    detail: 'PLAY Premium',
  },
  {
    id: 'pass',
    label: 'Subscribe · UCL Pass 199.-/month',
    detail: 'Monthly subscription',
  },
  {
    id: 'ad',
    label: 'Watch ad to continue',
    detail: 'Unlock another ' + previewSeconds + ' seconds of viewing',
  },
]
export default function LivePreviewPlayer({
  title,
  onBack,
  offerClaimed,
  onClaimOffer,
  onOpenDealsList,
  playbackLabel,
  skipPreview = false,
  sponsored,
  mobile,
  onLandscapeChange,
  initialOffers = false,
}) {
  const [seconds, setSeconds] = useState(skipPreview ? 0 : previewSeconds)
  const [sponsorEnd] = useState(() =>
    sponsored && !skipPreview && !initialOffers ? Date.now() + 15e3 : null,
  )
  const [sponsorActive, setSponsorActive] = useState(Boolean(sponsorEnd))
  const [showOffers, setShowOffers] = useState(initialOffers)
  const [adsLeft, setAdsLeft] = useState(4)
  const [selected, setSelected] = useState(offerClaimed ? 'pass' : 'offer')
  const [otp, setOtp] = useState(false)
  const [unlocked, setUnlocked] = useState(false)
  const [volume, setVolume] = useState(10)
  const [showProgram, setShowProgram] = useState(false)
  const [mobilePanel, setMobilePanel] = useState(null)
  const [favorite, setFavorite] = useState(false)
  const primary = useRef(null)
  const previewEnded = !sponsorActive && seconds === 0
  const expired = (showOffers || (skipPreview && adsLeft === 4)) && !unlocked
  const [showRedeemHint, setShowRedeemHint] = useState(
    playbackLabel === 'LIVE' && !skipPreview && !initialOffers,
  )
  const heading =
    previewEnded && !skipPreview
      ? 'Your free preview has ended'
      : 'Get access to watch'
  const available = options.filter(
    (option) => option.id !== 'offer' || !offerClaimed,
  )
  const canContinue = selected !== 'ad' || adsLeft > 0
  const mobileRedeem = mobile && otp && selected === 'offer'
  const offerAction = selected === 'offer' ? 'Redeem' : 'Continue'
  useLayoutEffect(() => {
    if (!mobile) return
    onLandscapeChange(!expired)
    return () => onLandscapeChange(false)
  }, [mobile, expired, onLandscapeChange])
  useLayoutEffect(() => {
    if (!otp) primary.current?.focus({ preventScroll: true })
  }, [expired, otp, unlocked, previewEnded])
  useEffect(() => {
    if (!showRedeemHint) return
    const timer = window.setTimeout(() => setShowRedeemHint(false), 3e3)
    return () => window.clearTimeout(timer)
  }, [showRedeemHint])
  useEffect(() => {
    if (showOffers) return
    if (sponsorActive) {
      const timer2 = window.setTimeout(
        () => setSponsorActive(false),
        Math.max(0, sponsorEnd - Date.now()),
      )
      return () => window.clearTimeout(timer2)
    }
    if (skipPreview && adsLeft === 4) return
    const end = Date.now() + previewSeconds * 1e3
    const timer = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((end - Date.now()) / 1e3))
      setSeconds(remaining)
      if (remaining === 0) window.clearInterval(timer)
    }, 100)
    return () => window.clearInterval(timer)
  }, [adsLeft, skipPreview, showOffers, sponsorActive, sponsorEnd])
  function continueWatching() {
    if (selected === 'ad') {
      setAdsLeft((left) => left - 1)
      setSeconds(previewSeconds)
      setSponsorActive(false)
      setShowOffers(false)
    } else setOtp(true)
  }
  const playerActions = h(
    'div',
    { className: 'live-player-actions' },
    h(
      'button',
      {
        type: 'button',
        className: 'live-player-round',
        'aria-label': 'Program information',
        'aria-pressed': showProgram,
        'data-remote': 'player-program',
        'data-up': 'player-back',
        'data-right': 'player-mute',
        onClick: () => setShowProgram((value) => !value),
      },
      '▣',
    ),
    showProgram &&
      h(
        'span',
        { className: 'live-player-program', role: 'status' },
        title,
        ' · ',
        playbackLabel,
      ),
    h(
      'div',
      { className: 'live-player-volume' },
      [
        ['Mute', '🔇', 'mute'],
        ['Volume down', '🔉', 'down'],
        ['Volume up', '🔊', 'up'],
      ].map(([label, icon, id], index) =>
        h(
          'button',
          {
            type: 'button',
            key: id,
            className: 'live-player-round',
            'aria-label': label,
            'data-remote': 'player-' + id,
            'data-up': 'player-back',
            'data-left': ['player-program', 'player-mute', 'player-down'][
              index
            ],
            'data-right': ['player-down', 'player-up'][index],
            onClick: () =>
              setVolume((value) =>
                index === 0
                  ? 0
                  : Math.max(0, Math.min(20, value + (index === 1 ? -1 : 1))),
              ),
          },
          h('span', { 'aria-hidden': 'true' }, icon),
        ),
      ),
      h('output', { 'aria-live': 'polite' }, 'Volume: ', volume),
    ),
  )
  const packageButton = h(
    'div',
    { className: 'live-preview-package-action' },
    showRedeemHint &&
      h(
        'span',
        {
          className: 'live-preview-note',
          id: 'preview-redeem-hint',
          role: 'tooltip',
        },
        h(
          'span',
          { className: 'live-preview-note-icon', 'aria-hidden': 'true' },
          'i',
        ),
        'Redeem offers to watch content',
      ),
    h(
      'button',
      {
        type: 'button',
        ref: primary,
        'data-remote': 'preview-packages',
        'data-left': mobile ? void 0 : 'preview-player-back',
        'aria-describedby': showRedeemHint ? 'preview-redeem-hint' : void 0,
        onClick: () => {
          setMobilePanel(null)
          setShowOffers(true)
        },
      },
      'View Packages',
    ),
  )
  const screen = h(
    'section',
    {
      className:
        'sports-main live-preview-player' +
        (mobile ? ' mobile-live-player' : ''),
      inert: mobileRedeem,
      'aria-label': expired
        ? heading
        : (unlocked ? 'Player · ' : 'Live preview · ') + title,
      onKeyDown: (event) => {
        if (event.key !== 'Escape' && event.key !== 'Backspace') return
        event.preventDefault()
        event.stopPropagation()
        onBack()
      },
    },
    unlocked && !mobile
      ? h(
          Fragment,
          null,
          h(SportsImage, {
            name: 'placeholder',
            className: 'live-preview-art',
          }),
          h(
            'div',
            { className: 'live-player-overlay' },
            h(
              'button',
              {
                type: 'button',
                className: 'live-player-round live-player-back',
                ref: primary,
                'aria-label': 'Back',
                'data-remote': 'player-back',
                'data-down': 'player-program',
                onClick: onBack,
              },
              h('span', {
                className: 'live-player-chevron',
                'aria-hidden': 'true',
              }),
            ),
            h(
              'div',
              { className: 'live-player-title' },
              h('strong', null, title),
              h('span', null, playbackLabel),
            ),
            h(
              'div',
              { className: 'live-player-bottom' },
              h(
                'div',
                { className: 'live-player-timeline' },
                h('span', null, '16:00'),
                h('progress', {
                  'aria-label': 'Playback progress',
                  value: 50,
                  max: 100,
                }),
                h('span', null, '17:30'),
              ),
              playerActions,
            ),
          ),
        )
      : expired && mobile
        ? h(
            Fragment,
            null,
            h(SportsImage, {
              name: 'placeholder',
              className: 'live-preview-art',
            }),
            h(
              'div',
              { className: 'mobile-player-offers', 'aria-label': heading },
              h(
                'header',
                null,
                h('h1', null, 'Unlock this match'),
                h(
                  'button',
                  {
                    type: 'button',
                    'aria-label': 'Close offers',
                    onClick: onBack,
                  },
                  '×',
                ),
              ),
              h(
                'div',
                {
                  className: 'mobile-player-offer-options',
                  role: 'group',
                  'aria-label': 'Ways to continue watching',
                },
                h('p', null, 'Choose an option to continue watching'),
                available.map((option, index) =>
                  h(
                    Fragment,
                    { key: option.id },
                    option.id === 'ad' && h('p', null, 'More options'),
                    h(
                      'button',
                      {
                        type: 'button',
                        ref: index === 0 ? primary : void 0,
                        'aria-pressed': selected === option.id,
                        disabled: option.id === 'ad' && adsLeft === 0,
                        onClick: () => setSelected(option.id),
                      },
                      h(
                        'strong',
                        null,
                        option.id === 'offer'
                          ? 'PLAY Premium'
                          : option.id === 'pass'
                            ? 'UCL Pass'
                            : 'Watch ads',
                      ),
                      h(
                        'b',
                        null,
                        option.id === 'offer'
                          ? 'Free'
                          : option.id === 'pass'
                            ? 'THB 199/month'
                            : adsLeft + ' Left',
                      ),
                      h(
                        'small',
                        null,
                        option.id === 'offer'
                          ? 'Free for 3 months · AIS Postpaid'
                          : option.detail,
                      ),
                    ),
                  ),
                ),
                h(
                  'details',
                  null,
                  h('summary', null, 'Terms and Conditions'),
                  h(
                    'small',
                    null,
                    'Free offer for AIS Postpaid. UCL Pass renews monthly. Watch ads for another 5 seconds of preview.',
                  ),
                ),
              ),
              h(
                'button',
                {
                  type: 'button',
                  'data-remote': 'preview-more',
                  onClick: onOpenDealsList,
                },
                'View more packages',
              ),
              h(
                'button',
                {
                  className: 'mobile-player-continue',
                  type: 'button',
                  disabled: !canContinue,
                  onClick: continueWatching,
                },
                offerAction,
              ),
            ),
          )
        : expired
          ? h(
              'div',
              { className: 'live-preview-ended' },
              h(
                'header',
                null,
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'live-preview-back',
                    'aria-label': 'Back',
                    'data-remote': 'preview-back',
                    'data-down': 'preview-' + available[0].id,
                    onClick: onBack,
                  },
                  h('span', {
                    className: 'live-player-chevron',
                    'aria-hidden': 'true',
                  }),
                ),
                h('h1', null, heading),
                h('p', null, 'Choose an option to continue watching'),
              ),
              h(
                'div',
                { className: 'live-preview-ended-grid' },
                h(
                  'div',
                  { className: 'live-preview-program' },
                  h(SportsImage, { name: 'placeholder' }),
                  h(
                    'div',
                    null,
                    h('small', null, 'ช่อง 501: Monomax1'),
                    h('strong', null, title),
                  ),
                  h('span', { className: 'sports-preview-tag' }, '501'),
                ),
                h(
                  'div',
                  {
                    className: 'live-preview-options',
                    role: 'group',
                    'aria-label': 'Ways to continue watching',
                  },
                  available.map((option, index) =>
                    h(
                      'button',
                      {
                        type: 'button',
                        key: option.id,
                        ref: index === 0 ? primary : void 0,
                        'aria-pressed': selected === option.id,
                        'data-remote': 'preview-' + option.id,
                        'data-up': index
                          ? 'preview-' + available[index - 1].id
                          : 'preview-back',
                        'data-down':
                          index < available.length - 1
                            ? 'preview-' + available[index + 1].id
                            : canContinue
                              ? 'preview-continue'
                              : 'preview-more',
                        onClick: () => setSelected(option.id),
                      },
                      h('span', {
                        className: 'live-preview-radio',
                        'aria-hidden': 'true',
                      }),
                      h(
                        'span',
                        null,
                        h('strong', null, option.label),
                        h('small', null, option.detail),
                      ),
                      option.id === 'ad' &&
                        h(
                          'span',
                          { className: 'live-preview-ad-count' },
                          adsLeft,
                          ' Left',
                        ),
                    ),
                  ),
                ),
              ),
              h(
                'div',
                { className: 'live-preview-ended-actions' },
                h(
                  'button',
                  {
                    type: 'button',
                    'data-remote': 'preview-more',
                    'data-up': 'preview-' + available.at(-1).id,
                    'data-right': canContinue ? 'preview-continue' : void 0,
                    onClick: onOpenDealsList,
                  },
                  'View more packages',
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    'data-remote': 'preview-continue',
                    'data-up': 'preview-' + selected,
                    'data-left': 'preview-more',
                    disabled: !canContinue,
                    onClick: continueWatching,
                  },
                  offerAction,
                ),
              ),
            )
          : h(
              Fragment,
              null,
              h(SportsImage, {
                name: 'placeholder',
                className: 'live-preview-art',
              }),
              mobile
                ? h(
                    Fragment,
                    null,
                    h(
                      'header',
                      { className: 'mobile-live-header' },
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'live-player-round',
                          ref: unlocked ? primary : void 0,
                          'aria-label': 'Back',
                          onClick: onBack,
                        },
                        h('span', {
                          className: 'live-player-chevron',
                          'aria-hidden': 'true',
                        }),
                      ),
                      h(
                        'div',
                        { className: 'mobile-live-identity' },
                        h(
                          'span',
                          {
                            className: 'mobile-live-channel',
                            'aria-hidden': 'true',
                          },
                          '501',
                        ),
                        h('small', null, 'ช่อง 501'),
                      ),
                      h(
                        'div',
                        { className: 'mobile-live-title' },
                        h('strong', null, title),
                        h('small', null, '04:00 – 05:30'),
                      ),
                      h(
                        'div',
                        { className: 'mobile-live-header-actions' },
                        sponsorActive &&
                          !unlocked &&
                          h(
                            'span',
                            { className: 'live-preview-sponsor' },
                            'AIS PLAY · SPONSOR',
                          ),
                        h(
                          'span',
                          {
                            className: 'mobile-live-icon',
                            'aria-label': unlocked ? 'Unlocked' : 'Preview',
                            role: 'img',
                          },
                          unlocked ? '♙' : '▣',
                        ),
                        h(
                          'span',
                          {
                            className: 'mobile-live-icon',
                            'aria-hidden': 'true',
                          },
                          '▱',
                        ),
                        h(
                          'span',
                          {
                            className: 'mobile-live-icon',
                            'aria-hidden': 'true',
                          },
                          '↗',
                        ),
                        h(
                          'button',
                          {
                            type: 'button',
                            className: 'mobile-channel-switch',
                            'aria-expanded': mobilePanel === 'channels',
                            onClick: () =>
                              setMobilePanel((current) =>
                                current === 'channels' ? null : 'channels',
                              ),
                          },
                          'Switch Channels',
                        ),
                      ),
                    ),
                    mobilePanel &&
                      h(
                        'div',
                        {
                          className: 'mobile-live-panel',
                          role: 'region',
                          'aria-label':
                            mobilePanel === 'channels'
                              ? 'Channels'
                              : 'Player settings',
                        },
                        mobilePanel === 'channels'
                          ? h('strong', null, '501 · Monomax1')
                          : playerActions,
                      ),
                    h(
                      'div',
                      { className: 'mobile-live-footer' },
                      !unlocked &&
                        h(
                          'div',
                          { className: 'live-preview-controls' },
                          sponsorActive
                            ? h(
                                'span',
                                { className: 'live-preview-timer' },
                                'Free to watch until ',
                                new Date(sponsorEnd).toLocaleTimeString(
                                  'en-GB',
                                ),
                                ' · Presented by SPONSOR',
                              )
                            : h(
                                'span',
                                {
                                  className: 'live-preview-timer',
                                  role: 'timer',
                                },
                                previewEnded
                                  ? 'Free preview ended'
                                  : 'You have 00:' +
                                      String(seconds).padStart(2, '0') +
                                      ' of free preview left',
                              ),
                          packageButton,
                        ),
                      h(
                        'div',
                        { className: 'mobile-live-progress' },
                        h('span', null, '04:00'),
                        h('progress', {
                          'aria-label': 'Playback progress',
                          value: 97,
                          max: 100,
                        }),
                        h('span', null, '05:30'),
                      ),
                      h(
                        'div',
                        { className: 'mobile-live-toolbar' },
                        h(
                          'button',
                          {
                            type: 'button',
                            className: 'live-player-round',
                            'aria-label': 'TV guide',
                            'aria-expanded': mobilePanel === 'channels',
                            onClick: () =>
                              setMobilePanel((current) =>
                                current === 'channels' ? null : 'channels',
                              ),
                          },
                          '▣',
                        ),
                        h(
                          'span',
                          {
                            className: 'mobile-live-icon',
                            'aria-hidden': 'true',
                          },
                          '▤',
                        ),
                        h(
                          'button',
                          {
                            type: 'button',
                            className: 'live-player-round',
                            'aria-label': 'Player settings',
                            'aria-expanded': mobilePanel === 'settings',
                            onClick: () =>
                              setMobilePanel((current) =>
                                current === 'settings' ? null : 'settings',
                              ),
                          },
                          h(SportsImage, { name: 'settings' }),
                        ),
                        h(
                          'span',
                          {
                            className: 'mobile-live-icon',
                            'aria-hidden': 'true',
                          },
                          '◴',
                        ),
                        h(
                          'button',
                          {
                            type: 'button',
                            className: 'live-player-round',
                            'aria-label': 'Favorite',
                            'aria-pressed': favorite,
                            onClick: () => setFavorite((value) => !value),
                          },
                          favorite ? '♥' : '♡',
                        ),
                        h(
                          'div',
                          {
                            className: 'mobile-live-view-icons',
                            'aria-hidden': 'true',
                          },
                          h('span', null, '▣'),
                          h('span', null, '⛶'),
                        ),
                      ),
                    ),
                  )
                : h(
                    Fragment,
                    null,
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'live-player-round live-player-back',
                        'aria-label': 'Back',
                        'data-remote': 'preview-player-back',
                        'data-right': 'preview-packages',
                        onClick: onBack,
                      },
                      h('span', {
                        className: 'live-player-chevron',
                        'aria-hidden': 'true',
                      }),
                    ),
                    h(
                      'span',
                      { className: 'live-preview-brand' },
                      '▷ AISPLAY',
                      sponsorActive &&
                        h(
                          'span',
                          { className: 'live-preview-sponsor' },
                          'SPONSOR',
                        ),
                    ),
                    h(
                      'div',
                      { className: 'live-preview-controls' },
                      sponsorActive
                        ? h(
                            'span',
                            { className: 'live-preview-timer' },
                            'Free to watch until ',
                            new Date(sponsorEnd).toLocaleTimeString('en-GB'),
                            ' · Presented by SPONSOR',
                          )
                        : h(
                            'span',
                            { className: 'live-preview-timer', role: 'timer' },
                            previewEnded
                              ? 'Free preview ended'
                              : 'You have 00:' +
                                  String(seconds).padStart(2, '0') +
                                  ' of free preview left',
                          ),
                      packageButton,
                    ),
                  ),
            ),
  )
  if (mobileRedeem)
    return h(Fragment, null, screen, h(MobileRedeem, {
      offer: packages[0],
      onClose: () => setOtp(false),
      onRedeem: () => {
        setOtp(false)
        setUnlocked(true)
        onClaimOffer()
      },
    }))
  return h(PackageOfferFlow, {
    active: otp,
    mobile,
    directOtp: true,
    paid: selected === 'pass',
    screen,
    onClose: (claimed) => {
      setOtp(false)
      if (claimed === true) {
        if (selected === 'offer') onClaimOffer()
        setUnlocked(true)
      }
    },
  })
}
