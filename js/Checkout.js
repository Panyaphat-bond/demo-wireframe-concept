import {
  h,
  Fragment,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from './dom.js'
const images = {
  './assets/checkout/confirm-Image5986.png': new URL(
    '../assets/checkout/confirm-Image5986.png',
    import.meta.url,
  ).href,
  './assets/checkout/confirm-ImageRatio.png': new URL(
    '../assets/checkout/confirm-ImageRatio.png',
    import.meta.url,
  ).href,
  './assets/checkout/confirm-ImageRatio1.png': new URL(
    '../assets/checkout/confirm-ImageRatio1.png',
    import.meta.url,
  ).href,
  './assets/checkout/otp-Backspace.svg': new URL(
    '../assets/checkout/otp-Backspace.svg',
    import.meta.url,
  ).href,
  './assets/checkout/otp-Caret.svg': new URL(
    '../assets/checkout/otp-Caret.svg',
    import.meta.url,
  ).href,
  './assets/checkout/otp-Icon.svg': new URL(
    '../assets/checkout/otp-Icon.svg',
    import.meta.url,
  ).href,
  './assets/checkout/otp-Image5987.png': new URL(
    '../assets/checkout/otp-Image5987.png',
    import.meta.url,
  ).href,
  './assets/checkout/otp-LeadingIcon.svg': new URL(
    '../assets/checkout/otp-LeadingIcon.svg',
    import.meta.url,
  ).href,
  './assets/checkout/otp-TvIconButton.svg': new URL(
    '../assets/checkout/otp-TvIconButton.svg',
    import.meta.url,
  ).href,
}
const asset = (name) => images['./assets/checkout/' + name]
export const otpPhone = '081-XXX-0082'
export const billingAccount = '880-XXX-4456'
const otpCooldown = 59
const keypad = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['delete', '0'],
]
export function CheckoutModal({
  kind,
  title,
  children,
  onKeyDown,
  backdrop,
  className = '',
  topBar,
}) {
  return h(
    'div',
    { className: 'checkout checkout-' + kind + ' ' + className },
    typeof backdrop === 'object'
      ? h(
          'div',
          {
            className: 'checkout-backdrop',
            inert: true,
            'aria-hidden': 'true',
          },
          backdrop,
        )
      : h('img', {
          className: 'checkout-backdrop',
          src:
            backdrop ??
            asset(
              kind === 'confirm'
                ? 'confirm-Image5986.png'
                : 'otp-Image5987.png',
            ),
          alt: '',
        }),
    h('div', { className: 'checkout-shade' }),
    topBar,
    h(
      'section',
      {
        className: 'checkout-dialog',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-labelledby': 'checkout-title',
        onKeyDown: (event) => {
          onKeyDown?.(event)
          if (event.key !== 'Tab') return
          const buttons = [
            ...event.currentTarget.querySelectorAll('button:not(:disabled)'),
          ]
          const current = buttons.indexOf(document.activeElement)
          event.preventDefault()
          buttons[
            (current + (event.shiftKey ? -1 : 1) + buttons.length) %
              buttons.length
          ]?.focus()
        },
      },
      h('h2', { id: 'checkout-title' }, title),
      children,
    ),
  )
}
export function ConfirmSubscription({ primaryRef, onNext, onBack }) {
  return h(
    CheckoutModal,
    { kind: 'confirm', title: 'Confirm Subscribe' },
    h(
      'div',
      { className: 'checkout-summary' },
      h(
        'div',
        { className: 'checkout-summary-top' },
        h(
          'div',
          { className: 'checkout-plan-logo' },
          h('img', { src: asset('confirm-ImageRatio.png'), alt: '' }),
          h('img', { src: asset('confirm-ImageRatio1.png'), alt: '' }),
        ),
        h(
          'div',
          null,
          'PLAY ULTIMATE',
          h('br', null),
          'Monthly Package',
          h('br', null),
          '999 Baht',
        ),
        h(
          'div',
          { className: 'checkout-total' },
          h('strong', null, '1,068.93 Baht / Month'),
          h('br', null),
          'VAT Included',
        ),
      ),
      h(
        'p',
        null,
        'Renews every month until you cancel',
        h('br', null),
        'Charge to AIS Bill: ',
        billingAccount,
      ),
    ),
    h(
      'p',
      { className: 'checkout-instructions' },
      'Next, We’ll send a 4-digit OTP code to ',
      h('strong', null, otpPhone),
      '.',
      h('br', null),
      "You won't be charged until you enter it.",
    ),
    h(
      'div',
      { className: 'checkout-actions' },
      h('button', { className: 'checkout-cancel', onClick: onBack }, 'Cancel'),
      h(
        'button',
        { className: 'checkout-primary', ref: primaryRef, onClick: onNext },
        'Confirm',
      ),
    ),
  )
}
export function MobileRedeem({ offer, onClose, onRedeem }) {
  const [step, setStep] = useState('terms')
  const action = useRef(null)
  useLayoutEffect(() => {
    action.current?.focus({ preventScroll: true })
  }, [step])
  return h(
        'div',
        {
          className: 'mobile-claim',
          'data-step': step,
          role: 'dialog',
          'aria-modal': 'true',
          'aria-label': step === 'terms' ? 'Offer terms' : 'Redeem with OTP',
          onKeyDown: (event) => {
            if (event.key !== 'Escape') return
            if (step === 'otp') setStep('terms')
            else onClose()
          },
        },
        step === 'terms'
          ? h(
              'section',
              { className: 'mobile-claim-sheet' },
              h('button', { className: 'mobile-claim-back', type: 'button', 'aria-label': 'Close offer', onClick: onClose }, '×'),
              h('h2', null, offer.title),
              h('p', null, 'Free for 3 months'),
              h(
                'ul',
                null,
                h('li', null, 'For AIS Postpaid customers'),
                h('li', null, '1 redemption per account'),
                h('li', null, 'THB 99/month after the free period until you cancel'),
                h('li', null, 'Valid until 31 Jan 2027'),
              ),
              h('p', null, 'Mobile Number: 092-XXX-6953'),
              h('button', { className: 'mobile-claim-confirm', type: 'button', ref: action, onClick: () => setStep('otp') }, 'Redeem'),
            )
          : h(OtpEntry, {
              primaryRef: action,
              offer: { title: offer.title, phone: '092-XXX-6953' },
              mobileOffer: { price: offer.price, detail: 'Then THB 99/month until you cancel.' },
              onBack: () => setStep('terms'),
              onNext: onRedeem,
            }),
      )
}

export function OtpEntry({
  primaryRef,
  onBack,
  onNext,
  purchase,
  description,
  backdropPanel,
  verification,
  offer,
  mobileOffer,
}) {
  const [code, setCode] = useState('')
  const [resendAt, setResendAt] = useState(
    () => Date.now() + (verification ? 0 : otpCooldown * 1e3),
  )
  const [remaining, setRemaining] = useState(verification ? 0 : otpCooldown)
  const canConfirm = code.length === 4
  const canResend = remaining === 0
  const confirmButton = useRef(null)
  useLayoutEffect(() => {
    if (canConfirm) confirmButton.current?.focus({ preventScroll: true })
  }, [canConfirm])
  useEffect(() => {
    const timer = window.setInterval(() => {
      const seconds = Math.max(0, Math.ceil((resendAt - Date.now()) / 1e3))
      setRemaining(seconds)
      if (seconds === 0) window.clearInterval(timer)
    }, 1e3)
    return () => window.clearInterval(timer)
  }, [resendAt])
  function enterDigit(digit) {
    setCode((value) =>
      digit === 'clear'
        ? ''
        : digit === 'delete'
          ? value.slice(0, -1)
          : (value + digit).slice(0, 4),
    )
  }
  function handleTyping(event) {
    if (event.ctrlKey || event.metaKey || event.altKey) return
    if (offer && event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      onBack()
      return
    }
    const digit =
      /^Digit[0-9]$/.test(event.code) ||
      (offer && /^Numpad[0-9]$/.test(event.code) && /^[0-9]$/.test(event.key))
    if (!digit && event.key !== 'Backspace') return
    event.preventDefault()
    enterDigit(event.key === 'Backspace' ? 'delete' : event.code.slice(-1))
  }
  function resend() {
    primaryRef.current?.focus()
    setCode('')
    setRemaining(otpCooldown)
    setResendAt(Date.now() + otpCooldown * 1e3)
  }
  if (mobileOffer)
    return h(
      'form',
      {
        className: 'mobile-player-otp',
        'aria-label': 'Enter the 4-digit OTP code',
        onSubmit: (event) => {
          event.preventDefault()
          if (canConfirm) onNext()
        },
      },
      h(
        'header',
        null,
        h(
          'button',
          { type: 'button', 'aria-label': 'Back', onClick: onBack },
          '‹',
        ),
        h('h1', null, offer.title),
      ),
      h(
        'div',
        { className: 'mobile-player-otp-price' },
        h('strong', null, mobileOffer.price),
        h('p', null, mobileOffer.detail),
      ),
      h('p', null, 'Internet Number: ', billingAccount),
      h(
        'div',
        { className: 'mobile-player-pin' },
        h('input', {
          ref: primaryRef,
          'aria-label': 'OTP code',
          inputMode: 'numeric',
          autoComplete: 'one-time-code',
          value: code,
          onChange: (event) =>
            setCode(event.target.value.replace(/[^0-9]/g, '').slice(0, 4)),
        }),
        Array.from({ length: 4 }, (_, index) =>
          h(
            'span',
            {
              key: index,
              'aria-hidden': 'true',
              'data-current': index === code.length,
            },
            code[index],
          ),
        ),
      ),
      h(
        'p',
        { role: 'status' },
        'OTP has been sent to your Mobile Number',
        h('br', null),
        offer.phone,
        !canResend &&
          h(
            Fragment,
            null,
            h('br', null),
            'Did not receive OTP? Resend available in ',
            remaining,
            ' seconds.',
          ),
      ),
      h(
        'button',
        {
          className: 'mobile-player-continue',
          type: 'submit',
          ref: confirmButton,
          disabled: !canConfirm,
        },
        'Done',
      ),
      h(
        'button',
        { type: 'button', disabled: !canResend, onClick: resend },
        'Request OTP',
      ),
    )
  const bottomTargets = [
    'close',
    canResend ? 'resend' : canConfirm ? 'verify' : 'close',
    canConfirm ? 'verify' : 'close',
  ]
  const keys = verification
    ? [...keypad.slice(0, 3), ['clear', '0', 'delete']]
    : keypad
  return h(
    CheckoutModal,
    {
      kind: 'otp',
      title: offer?.title ?? 'Enter the 4-digit OTP code',
      onKeyDown: handleTyping,
      backdrop: backdropPanel ?? purchase?.backdrop,
      className: offer
        ? 'sports-details-modal sports-offer-otp'
        : verification
          ? 'activation-otp-modal'
          : '',
      topBar: verification?.topBar,
    },
    h(
      'p',
      { className: 'checkout-otp-description' },
      description ??
        h(
          Fragment,
          null,
          h('strong', null, purchase?.total ?? '1,068.93', ' Baht'),
          ' ',
          purchase
            ? 'as a one-time payment.'
            : 'Renews every month until you cancel',
          h('br', null),
          'to your billing account: ',
          h('strong', null, billingAccount),
        ),
    ),
    h(
      'div',
      { className: 'checkout-otp-content' },
      h(
        'div',
        {
          className: 'checkout-pin',
          role: 'status',
          'aria-label': code.length + ' of 4 digits entered',
        },
        Array.from({ length: 4 }, (_, index) =>
          h(
            'span',
            {
              className: index === code.length ? 'checkout-pin-current' : '',
              key: index,
              'aria-hidden': 'true',
            },
            code[index] ||
              (verification
                ? h('span', { className: 'activation-otp-placeholder' }, '0')
                : index === code.length &&
                  h('img', { src: asset('otp-Caret.svg'), alt: '' })),
          ),
        ),
      ),
      h(
        'div',
        {
          className: 'checkout-keypad',
          role: 'group',
          'aria-label': 'OTP keypad',
        },
        keys.map((row, line) =>
          row.map((key, column) =>
            h(
              'button',
              {
                key,
                ref: key === '1' ? primaryRef : void 0,
                'data-remote': key,
                'data-left': row[column - 1],
                'data-right': row[column + 1],
                'data-up': keys[line - 1]?.[column],
                'data-down': keys[line + 1]?.[column] ?? bottomTargets[column],
                'aria-label':
                  key === 'delete'
                    ? 'Delete digit'
                    : key === 'clear'
                      ? 'Clear code'
                      : void 0,
                onClick: () => enterDigit(key),
              },
              key === 'delete' || key === 'clear'
                ? h('img', {
                    src:
                      key === 'clear'
                        ? verification.clearIcon
                        : asset('otp-Backspace.svg'),
                    width: '36',
                    height: '36',
                    alt: '',
                  })
                : key,
            ),
          ),
        ),
      ),
      h(
        'p',
        { className: 'checkout-otp-notice', role: 'status' },
        'OTP has been sent to ',
        h('strong', null, offer?.phone ?? verification?.phone ?? otpPhone),
        offer &&
          remaining > 0 &&
          h(
            Fragment,
            null,
            h('br', null),
            'Did not receive OTP? Resend available in ',
            remaining,
            ' seconds.',
          ),
      ),
    ),
    h(
      'div',
      { className: 'checkout-actions' },
      h(
        'button',
        {
          className: offer ? 'checkout-cancel' : 'checkout-close',
          'aria-label': offer || verification ? 'Back' : 'Close OTP',
          'data-remote': 'close',
          'data-up': verification ? 'clear' : 'delete',
          'data-right': canResend ? 'resend' : canConfirm ? 'verify' : void 0,
          onClick: onBack,
        },
        offer
          ? '‹  Back'
          : h(
              Fragment,
              null,
              h('img', {
                src: asset('otp-TvIconButton.svg'),
                width: '84',
                height: '84',
                alt: '',
              }),
              h('img', {
                src: verification?.backIcon ?? asset('otp-Icon.svg'),
                width: verification ? 32 : 42,
                height: verification ? 32 : 42,
                alt: '',
              }),
            ),
      ),
      h(
        'button',
        {
          className: 'checkout-resend',
          'data-remote': 'resend',
          'data-up': '0',
          'data-left': 'close',
          'data-right': canConfirm ? 'verify' : void 0,
          disabled: !canResend,
          onClick: resend,
        },
        h('img', {
          src: verification?.resendIcon ?? asset('otp-LeadingIcon.svg'),
          width: '32',
          height: '32',
          alt: '',
        }),
        'Resend OTP',
        !offer && remaining > 0 && ' (' + remaining + 's)',
      ),
      h(
        'button',
        {
          className: 'checkout-primary',
          ref: confirmButton,
          'data-remote': 'verify',
          'data-up': '9',
          'data-left': canResend ? 'resend' : 'close',
          disabled: !canConfirm,
          onClick: onNext,
        },
        verification &&
          h('img', {
            src: verification.confirmIcon,
            width: '32',
            height: '32',
            alt: '',
          }),
        offer ? 'Done' : (verification?.confirmLabel ?? 'Confirm'),
      ),
    ),
    verification?.handoffHint &&
      h('p', { className: 'activation-otp-handoff' }, verification.handoffHint),
  )
}
