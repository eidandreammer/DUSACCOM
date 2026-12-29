/*
 * Bite Sites — Credit Footer, React port.
 *
 * The markup is declarative; the morph is not. All the geometry lives in
 * bitesites-credit-footer.js and is written straight onto the node as custom
 * properties, which keeps a scroll-linked animation on the compositor and out of
 * the reconciler. Do not reach for useState here — a scroll handler that
 * re-renders every frame looks fine on a laptop and costs a phone real battery.
 *
 * VENDORED — do not edit. Project overrides live in host.css.
 */

import { useEffect, useRef } from 'react'
import { attach, BITESITES_URL, CHEV_STATES, DEFAULTS, leftArm } from './bitesites-credit-footer.js'
import './bitesites-credit-footer.css'
import logoFull from './bitesites-logo-full.webp'

const CHEV_RIGHT = 'M0 188.328L0 167.547L85.484 95.688L0 21.453L0 0L146.109 96.375Z'
/* Pose for the first paint: the full lockup, so the credit is complete even if the script never starts. */
const REST = 0

export default function BiteSitesCreditFooter({
  href = BITESITES_URL,
  label = DEFAULTS.label,
  eyebrow = DEFAULTS.eyebrow,
  copy = DEFAULTS.copy,
  onDark = false,
  logoSrc = logoFull,
  ...options
}) {
  const logoRef = useRef(null)
  const armPose = (state) =>
    `translate(${state.x[REST]} ${state.y[REST]}) scale(${state.s[REST]})`

  useEffect(() => {
    const handle = attach(logoRef.current, options)
    return () => handle.destroy()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className={`bitesites-credit${onDark ? ' bitesites-credit--on-dark' : ''}`}>
      <div className="bitesites-credit-inner">
        {/* aria-hidden: the anchor's label already says "Made by BiteSites", and a
            screen reader should not hear the attribution twice. */}
        {eyebrow ? (
          <p className="bitesites-credit-eyebrow" aria-hidden="true">
            {eyebrow}
          </p>
        ) : null}
        <a
          ref={logoRef}
          className="bitesites-morph-logo"
          href={href}
          target="_blank"
          /* noopener without noreferrer: the opener stays protected while normal
             referral traffic remains visible to bitesites.org analytics. */
          rel="noopener"
          aria-label={label}
        >
          <span className="bitesites-morph-stage" aria-hidden="true">
            <svg
              className="bitesites-morph-svg"
              viewBox="0 0 500 500"
              fill="currentColor"
              focusable="false"
            >
              <g data-bitesites-arm="left" transform={armPose(CHEV_STATES.left)}>
                <path d={leftArm()} />
              </g>
              <g data-bitesites-arm="right" transform={armPose(CHEV_STATES.right)}>
                <path d={CHEV_RIGHT} />
              </g>
            </svg>
            {/* Both layers are the same full lockup, each clipped to one band of it. */}
            <span className="bitesites-morph-type">
              <img
                className="bitesites-morph-wordline"
                src={logoSrc}
                alt=""
                width="500"
                height="500"
              />
              <img
                className="bitesites-morph-tagline"
                src={logoSrc}
                alt=""
                width="500"
                height="500"
              />
            </span>
          </span>
        </a>
        <p className="bitesites-credit-copy">{copy}</p>
      </div>
    </div>
  )
}
