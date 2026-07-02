"use client"

import { track } from "@vercel/analytics"

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** Vercel Analytics custom event name, e.g. "cv_downloaded". */
  event: string
  /** Event properties. Vercel accepts flat string/number/boolean values only. */
  eventData?: Record<string, string | number | boolean>
}

/**
 * An anchor that fires a Vercel Analytics custom event on click, then navigates
 * as normal. Lets us drop click tracking into server-rendered markup by keeping
 * only the anchor itself on the client (the "client leaf" pattern).
 */
export function TrackedLink({ event, eventData, onClick, children, ...rest }: Props) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        track(event, eventData)
        onClick?.(e)
      }}
    >
      {children}
    </a>
  )
}
