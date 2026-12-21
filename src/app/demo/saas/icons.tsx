import type { SVGProps } from "react"

type IconProps = SVGProps<SVGSVGElement>

function Svg({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  )
}

export function IconRingkasan(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3 3h5.2v5.2H3zM11.8 3H17v3.4h-5.2zM11.8 9.2H17V17h-5.2zM3 11h5.2v6H3z" />
    </Svg>
  )
}

export function IconTransaksi(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 3h10v15l-2-1.4L11 18l-2-1.4L7 18l-2-1.4V3Z" />
      <path d="M7.6 7h4.8M7.6 10.4h4.8" />
    </Svg>
  )
}

export function IconPengguna(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="8" cy="7" r="2.8" />
      <path d="M3 16.4c.5-2.6 2.4-4.1 5-4.1s4.5 1.5 5 4.1" />
      <path d="M13.6 4.6a2.8 2.8 0 0 1 0 5.2M15.4 12.8c1 .6 1.7 1.8 2 3.6" />
    </Svg>
  )
}

export function IconPeran(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M10 2.6 16 5v4.6c0 3.4-2.4 6.2-6 7.8-3.6-1.6-6-4.4-6-7.8V5l6-2.4Z" />
      <path d="m7.4 9.9 1.8 1.8 3.4-3.6" />
    </Svg>
  )
}

export function IconSearch(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="8.8" cy="8.8" r="5.3" />
      <path d="m12.8 12.8 3.4 3.4" />
    </Svg>
  )
}

export function IconSun(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="10" cy="10" r="3.4" />
      <path d="M10 2.2v1.6M10 16.2v1.6M2.2 10h1.6M16.2 10h1.6M4.5 4.5l1.1 1.1M14.4 14.4l1.1 1.1M15.5 4.5l-1.1 1.1M5.6 14.4l-1.1 1.1" />
    </Svg>
  )
}

export function IconMoon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M16.4 12.1A6.8 6.8 0 0 1 7.9 3.6a6.9 6.9 0 1 0 8.5 8.5Z" />
    </Svg>
  )
}

export function IconMenu(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3 5.5h14M3 10h14M3 14.5h14" />
    </Svg>
  )
}

export function IconClose(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m4.5 4.5 11 11M15.5 4.5l-11 11" />
    </Svg>
  )
}

export function IconSidebar(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="3.4" width="14" height="13.2" rx="2" />
      <path d="M7.6 3.4v13.2" />
      <path d="M12.2 7.4 9.9 9.7l2.3 2.3" />
    </Svg>
  )
}

export function IconDownload(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M10 2.8v8.4M6.6 8l3.4 3.4L13.4 8" />
      <path d="M3.4 13.2v2.6c0 .8.6 1.4 1.4 1.4h10.4c.8 0 1.4-.6 1.4-1.4v-2.6" />
    </Svg>
  )
}

export function IconRefresh(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M16.2 8.4A6.4 6.4 0 0 0 4.6 6.2L3 8.2" />
      <path d="M3 3.8v4.4h4.4" />
      <path d="M3.8 11.6a6.4 6.4 0 0 0 11.6 2.2l1.6-2" />
      <path d="M17 16.2v-4.4h-4.4" />
    </Svg>
  )
}

export function IconCheck(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m4 10.5 3.6 3.6L16 5.6" />
    </Svg>
  )
}

export function IconMinus(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 10h10" />
    </Svg>
  )
}

export function IconChevronRight(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m7.5 4.5 5.5 5.5-5.5 5.5" />
    </Svg>
  )
}

export function IconPlus(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M10 4v12M4 10h12" />
    </Svg>
  )
}

export function IconPause(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M7 4v12M13 4v12" />
    </Svg>
  )
}

export function IconPlay(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6.5 4.2 15 10l-8.5 5.8V4.2Z" />
    </Svg>
  )
}

export function IconAlert(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M10 2.8 18 16.4H2L10 2.8Z" />
      <path d="M10 7.6v3.8M10 14.1v.1" />
    </Svg>
  )
}

export function IconLock(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="4.2" y="8.4" width="11.6" height="8.2" rx="1.6" />
      <path d="M6.8 8.4V6.6a3.2 3.2 0 0 1 6.4 0v1.8" />
    </Svg>
  )
}

export function IconMark(props: IconProps) {
  return (
    <Svg {...props} strokeWidth={1.8}>
      <path d="M3 5.4h12M3 10h8M3 14.6h5" />
      <circle cx="16.2" cy="10" r="1.8" />
    </Svg>
  )
}
