import { ImageResponse } from "next/og"

// ImageResponse renders outside the page, so CSS variables do not exist here.
// These literals mirror the Paper/Void tokens: --text-primary (tile) and --accent-work in Void (puck).
const TILE = "#111111"
const PUCK_TOP = "#E3CC9A"
const PUCK_SIDE = "#C8A766"

/** The site icon: the ochre cylinder from the home page scene on a dark tile. Reads on light and dark browser tabs. */
export function brandIcon(size: number) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: TILE,
          borderRadius: size * 0.22,
        }}
      >
        <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 100 100">
          <path d="M14 38 V68 A36 16 0 0 0 86 68 V38 Z" fill={PUCK_SIDE} />
          <ellipse cx="50" cy="38" rx="36" ry="16" fill={PUCK_TOP} />
        </svg>
      </div>
    ),
    { width: size, height: size }
  )
}
