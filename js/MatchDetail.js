import { h, Fragment, useRef, useState } from './dom.js'
import {
  FixtureCard,
  leagueFixtures,
  leagues,
  ProjectedRail,
  SportsImage,
  UpcomingCountdown,
} from './SportsMain.js'
import LivePreviewPlayer from './LivePreviewPlayer.js'
export const sampleMatch = {
  title: 'Liverpool vs Arsenal',
  league: 'Premier League',
  time: '14:00',
}
export function relatedMatchFixtures(item) {
  const competition = leagues.find((league) => league.title === item.league)
  return competition
    ? leagueFixtures(competition)
    : [
        ['Liverpool vs Bournemouth', 'Live now'],
        [item.title, item.time],
        ['Liverpool vs Newcastle', '16:00'],
        ['Chelsea vs Tottenham', '21:00'],
        ['Manchester City vs Brighton', '22:00'],
      ].map(([title, time], id) => ({ title, time, id, league: item.league }))
}
export default function MatchDetail({
  match = null,
  primaryRef,
  onBack,
  onOpenMatch,
  offerClaimed,
  onClaimOffer,
  onOpenDealsList,
  returnPosition,
}) {
  const item = match ?? sampleMatch
  const live = !item.format && item.time === 'Live now'
  const watchNow = !live && !item.format ? item.watchNow : null
  const actions = live
    ? ['Watch Live', 'Add to My List']
    : item.format
      ? ['Get Access', 'Add to My List']
      : [watchNow ? 'Watch' : 'Get Access', 'Set Reminder', 'Add to My List']
  const related = relatedMatchFixtures(item)
  const teams = item.title.split(' vs ')
  const [reminders, setReminders] = useState({})
  const [saved, setSaved] = useState({})
  const [player, setPlayer] = useState(
    returnPosition?.id === 'preview-more'
      ? 'offers'
      : item.openLive
        ? 'preview'
        : null,
  )
  const view = useRef(null)
  const matchKey =
    item.league + ':' + item.title + ':' + (item.format ?? 'match')
  const kickoff = item.time === 'Starting soon' || live ? '22:00' : item.time
  function stopPlayback() {
    if (item.openLive) {
      onBack()
      return
    }
    setPlayer(null)
    requestAnimationFrame(() =>
      primaryRef.current?.focus({ preventScroll: true }),
    )
  }
  function followFocus(event) {
    const viewport = view.current
    const { remote } = event.target.dataset
    if (!remote) return
    const track = event.target.closest('.sports-track')
    if (track) {
      const button = event.target.getBoundingClientRect()
      const bounds = track.getBoundingClientRect()
      const scale = bounds.width / track.clientWidth
      if (button.right > bounds.right)
        track.scrollLeft += (button.right - bounds.right) / scale + 16
      if (button.left < bounds.left)
        track.scrollLeft += (button.left - bounds.left) / scale - 16
    }
    if (remote.startsWith('match-archive-')) {
      const rail = event.target.closest('.sports-rail')
      const bounds = viewport.getBoundingClientRect()
      viewport.scrollTop +=
        (rail.getBoundingClientRect().top - bounds.top) /
        (bounds.height / viewport.clientHeight)
    } else viewport.scrollTop = 0
  }
  const page = h(
    'article',
    {
      className: 'sports-main match-detail',
      'aria-label': 'Match Detail',
      onFocus: followFocus,
    },
    h(
      'div',
      { ref: view, className: 'match-detail-scroll' },
      h(
        'header',
        { className: 'match-detail-hero' },
        h(SportsImage, { name: 'placeholder', className: 'match-detail-art' }),
        h(
          'button',
          {
            type: 'button',
            className: 'match-detail-back',
            'aria-label': 'Back from Match Detail',
            'data-remote': 'match-back',
            'data-down': 'match-action-0',
            onClick: onBack,
          },
          '‹',
        ),
        h(
          'div',
          { className: 'match-detail-info' },
          h(
            'h1',
            { className: 'match-detail-teams' },
            teams.map((team, index) =>
              h(
                Fragment,
                { key: team },
                index > 0 && h('span', { className: 'match-detail-vs' }, 'VS'),
                h(
                  'span',
                  { className: 'match-detail-team' },
                  h(
                    'span',
                    { 'aria-hidden': 'true' },
                    team.slice(0, 2).toUpperCase(),
                  ),
                  team,
                ),
              ),
            ),
          ),
          h(
            'div',
            { className: 'sports-preview-badges' },
            h(SportsImage, {
              name: 'premium',
              className: 'sports-preview-premium',
            }),
            h(
              'span',
              { className: 'sports-preview-tag' },
              'ช่อง 501: Monomax1',
            ),
            h('span', { className: 'sports-preview-tag' }, item.league),
          ),
          item.format
            ? h('p', null, item.format === 'highlights' ? 'Highlight' : 'Rerun')
            : h(
                Fragment,
                null,
                h(
                  'p',
                  null,
                  'Starting: ',
                  h('time', null, '7 ก.พ. 69 · ', kickoff, ' น.'),
                ),
                live
                  ? h('span', { className: 'sports-preview-live' }, 'LIVE')
                  : h(UpcomingCountdown, {
                      key: matchKey,
                      startingSoon: item.time === 'Starting soon',
                    }),
                watchNow &&
                  h(
                    'p',
                    { className: 'match-detail-watch-now' },
                    h('span', { className: 'sports-preview-live' }, 'LIVE'),
                    ' Now on this channel: ',
                    h('strong', null, watchNow),
                  ),
              ),
          h(
            'div',
            { className: 'match-detail-actions' },
            actions.map((label, index) =>
              h(
                'button',
                {
                  key: label,
                  type: 'button',
                  ref: index === 0 ? primaryRef : void 0,
                  'data-remote': 'match-action-' + index,
                  'data-left': index ? 'match-action-' + (index - 1) : void 0,
                  'data-right':
                    index < actions.length - 1
                      ? 'match-action-' + (index + 1)
                      : void 0,
                  'data-up': 'match-back',
                  'data-down': 'match-related-0',
                  'aria-pressed':
                    label === 'Set Reminder'
                      ? !!reminders[matchKey]
                      : label === 'Add to My List'
                        ? !!saved[matchKey]
                        : void 0,
                  onClick: () => {
                    if (label === 'Watch Live' || label === 'Watch')
                      setPlayer('preview')
                    if (label === 'Get Access') setPlayer('access')
                    if (label === 'Set Reminder')
                      setReminders((current) => ({
                        ...current,
                        [matchKey]: !current[matchKey],
                      }))
                    if (label === 'Add to My List')
                      setSaved((current) => ({
                        ...current,
                        [matchKey]: !current[matchKey],
                      }))
                  },
                },
                label === 'Set Reminder' && reminders[matchKey]
                  ? 'Reminder Set'
                  : label === 'Add to My List' && saved[matchKey]
                    ? 'Added to My List'
                    : label,
              ),
            ),
          ),
        ),
      ),
      h(
        ProjectedRail,
        { title: 'Live & Upcoming Match' },
        related.map((fixture, index) =>
          h(FixtureCard, {
            key: fixture.id,
            item: fixture,
            mode: 'live',
            onChoose: (next) => {
              onOpenMatch(next)
              primaryRef.current?.focus({ preventScroll: true })
            },
            navigationProps: {
              'data-remote': 'match-related-' + index,
              'data-up': 'match-action-0',
              'data-down': 'match-archive-0',
              'data-left': index ? 'match-related-' + (index - 1) : void 0,
              'data-right':
                index + 1 < related.length
                  ? 'match-related-' + (index + 1)
                  : void 0,
            },
          }),
        ),
      ),
      ['highlights', 'reruns'].map((format, index) =>
        h(
          ProjectedRail,
          { key: format, title: index ? 'Rerun' : 'Highlight' },
          h(FixtureCard, {
            item,
            mode: format,
            onChoose: () => {
              onOpenMatch({ ...item, format })
              primaryRef.current?.focus({ preventScroll: true })
            },
            navigationProps: {
              'data-remote': 'match-archive-' + index,
              'data-up': index ? 'match-archive-0' : 'match-related-0',
              'data-down': index ? void 0 : 'match-archive-1',
            },
          }),
        ),
      ),
    ),
  )
  return player
    ? h(LivePreviewPlayer, {
        sponsored: live && item.sponsoredPreview,
        title: watchNow ?? item.title,
        playbackLabel:
          item.format === 'highlights'
            ? 'Highlight'
            : item.format === 'reruns'
              ? 'Rerun'
              : live || watchNow
                ? 'LIVE'
                : item.league,
        skipPreview: player === 'access',
        initialOffers: player === 'offers',
        onBack: stopPlayback,
        offerClaimed,
        onClaimOffer,
        onOpenDealsList,
      })
    : page
}
