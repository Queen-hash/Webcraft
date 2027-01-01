"use client"

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react"
import {
  allNavItems,
  can,
  formatCompactRupiah,
  formatDate,
  formatDateTime,
  formatRupiah,
  navGroups,
  permissionMatrix,
  revenueByDay,
  roleLabel,
  roleOptions,
  sampleTransactions,
  sampleUsers,
  statusLabel,
  userStatusLabel,
  type Role,
  type TeamUser,
  type Transaction,
  type TransactionStatus,
  type UserStatus,
  type ViewId,
} from "./data"
import {
  IconAlert,
  IconCheck,
  IconChevronRight,
  IconClose,
  IconDownload,
  IconLock,
  IconMark,
  IconMenu,
  IconMinus,
  IconMoon,
  IconPengguna,
  IconPeran,
  IconPlus,
  IconRefresh,
  IconRingkasan,
  IconSearch,
  IconSidebar,
  IconSun,
  IconTransaksi,
} from "./icons"

type Range = 7 | 30
type SortKey = "date" | "amount"
type SortState = { key: SortKey; dir: "asc" | "desc" }
type Toast = { id: number; message: string }

const statusFilters: ("semua" | TransactionStatus)[] = ["semua", "lunas", "menunggu", "gagal"]
const userStatusFilters: ("semua" | UserStatus)[] = ["semua", "menunggu", "aktif", "nonaktif"]

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function formatClock(date: Date | null) {
  if (!date) return "-"
  return [date.getHours(), date.getMinutes(), date.getSeconds()]
    .map((value) => String(value).padStart(2, "0"))
    .join(".")
}

function buildStamp() {
  const now = new Date()
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-")
}

function csvCell(value: string | number) {
  const raw = String(value)
  // Neutralize spreadsheet formula injection if this demo helper is reused in production.
  const text = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw
  return /[";\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

function buildCsv(rows: (string | number)[][]) {
  return `\uFEFFsep=;\r\n${rows.map((row) => row.map(csvCell).join(";")).join("\r\n")}`
}

function downloadFile(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8" })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement("a")
  anchor.href = url
  anchor.download = filename
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function ViewIcon({ id, className }: { id: ViewId; className?: string }) {
  if (id === "ringkasan") return <IconRingkasan className={className} />
  if (id === "transaksi") return <IconTransaksi className={className} />
  if (id === "pengguna") return <IconPengguna className={className} />
  return <IconPeran className={className} />
}

function StatusBadge({ status }: { status: TransactionStatus }) {
  return (
    <span className={`kd-status kd-status--${status}`}>
      <span className="kd-status-dot" aria-hidden="true" />
      {statusLabel[status]}
    </span>
  )
}

function PageHead({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children?: ReactNode
}) {
  return (
    <header className="kd-pagehead">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {children ? <div className="kd-headactions">{children}</div> : null}
    </header>
  )
}

function TransactionsTable({
  rows,
  onOpen,
  sort,
  onSort,
  onReset,
}: {
  rows: Transaction[]
  onOpen: (id: string) => void
  sort?: SortState
  onSort?: (key: SortKey) => void
  onReset?: () => void
}) {
  const sortMark = (key: SortKey) => {
    if (!sort || sort.key !== key) return "\u2195"
    return sort.dir === "asc" ? "\u2191" : "\u2193"
  }

  return (
    <div className="kd-table-wrap">
      <table className="kd-table kd-table--stack">
        <caption className="kd-sr">Daftar transaksi, data contoh</caption>
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Pelanggan</th>
            <th scope="col" aria-sort={sort?.key === "date" ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}>
              {onSort ? (
                <button type="button" className="kd-sortbtn" onClick={() => onSort("date")}>
                  Tanggal <span aria-hidden="true">{sortMark("date")}</span>
                </button>
              ) : (
                "Tanggal"
              )}
            </th>
            <th scope="col">Metode</th>
            <th scope="col">Status</th>
            <th scope="col" aria-sort={sort?.key === "amount" ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}>
              {onSort ? (
                <button type="button" className="kd-sortbtn kd-sortbtn--end" onClick={() => onSort("amount")}>
                  Jumlah <span aria-hidden="true">{sortMark("amount")}</span>
                </button>
              ) : (
                <span className="kd-align-end">Jumlah</span>
              )}
            </th>
            <th scope="col">
              <span className="kd-sr">Aksi</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((transaction) => (
            <tr key={transaction.id}>
              <td data-label="ID">
                <span className="kd-mono kd-id">{transaction.id}</span>
              </td>
              <td data-label="Pelanggan">
                <span className="kd-cust">
                  <strong>{transaction.customer}</strong>
                  <span>{transaction.email}</span>
                </span>
              </td>
              <td data-label="Tanggal">{formatDate(transaction.date)}</td>
              <td data-label="Metode">{transaction.method}</td>
              <td data-label="Status">
                <StatusBadge status={transaction.status} />
              </td>
              <td data-label="Jumlah" className="kd-num">
                {formatRupiah(transaction.amount)}
              </td>
              <td data-label="Aksi">
                <button
                  type="button"
                  className="kd-textbtn"
                  onClick={() => onOpen(transaction.id)}
                  aria-label={`Lihat detail ${transaction.id}`}
                >
                  Detail
                  <IconChevronRight className="kd-icon kd-icon--xs" />
                </button>
              </td>
            </tr>
          ))}
          {rows.length === 0 ? (
            <tr>
              <td colSpan={7} className="kd-emptycell">
                <div className="kd-empty">
                  <strong>Tidak ada transaksi yang cocok</strong>
                  <p>Ubah kata kunci, atau hapus filter status untuk melihat semua baris.</p>
                  {onReset ? (
                    <button type="button" className="kd-btn kd-btn--quiet kd-btn--small" onClick={onReset}>
                      Hapus filter
                    </button>
                  ) : null}
                </div>
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  )
}

const CHART_WIDTH = 640
const CHART_HEIGHT = 200
const CHART_PAD_X = 6
const CHART_PAD_Y = 16

function smoothLine(points: [number, number][]) {
  if (points.length < 2) return ""
  const slopes: number[] = []
  for (let index = 0; index < points.length - 1; index += 1) {
    const [x0, y0] = points[index]
    const [x1, y1] = points[index + 1]
    slopes.push((y1 - y0) / (x1 - x0))
  }

  const tangents: number[] = new Array(points.length)
  tangents[0] = slopes[0]
  tangents[points.length - 1] = slopes[slopes.length - 1]
  for (let index = 1; index < points.length - 1; index += 1) {
    const previous = slopes[index - 1]
    const next = slopes[index]
    if (previous * next <= 0) {
      tangents[index] = 0
    } else {
      const w1 = 2 * (points[index + 1][0] - points[index][0]) + (points[index][0] - points[index - 1][0])
      const w2 = points[index + 1][0] - points[index][0] + 2 * (points[index][0] - points[index - 1][0])
      tangents[index] = (w1 + w2) / (w1 / previous + w2 / next)
    }
  }

  let path = `M${points[0][0].toFixed(1)},${points[0][1].toFixed(1)}`
  for (let index = 0; index < points.length - 1; index += 1) {
    const [x0, y0] = points[index]
    const [x1, y1] = points[index + 1]
    const third = (x1 - x0) / 3
    const c1 = `${(x0 + third).toFixed(1)},${(y0 + tangents[index] * third).toFixed(1)}`
    const c2 = `${(x1 - third).toFixed(1)},${(y1 - tangents[index + 1] * third).toFixed(1)}`
    path += ` C${c1} ${c2} ${x1.toFixed(1)},${y1.toFixed(1)}`
  }
  return path
}

function RevenueChart({ values, startDay }: { values: number[]; startDay: number }) {
  const gradientId = useId().replace(/:/g, "")
  const [active, setActive] = useState<number | null>(null)
  const max = Math.max(...values) * 1.08
  const step =
    values.length > 1 ? (CHART_WIDTH - CHART_PAD_X * 2) / (values.length - 1) : 0
  const points = values.map((value, index) => {
    const x = CHART_PAD_X + index * step
    const y = CHART_HEIGHT - CHART_PAD_Y - (value / max) * (CHART_HEIGHT - CHART_PAD_Y * 2)
    return [x, y] as [number, number]
  })
  const line = smoothLine(points)
  const baseY = CHART_HEIGHT - CHART_PAD_Y
  const last = points[points.length - 1]
  const area = `${line} L${last[0].toFixed(1)},${baseY} L${points[0][0].toFixed(1)},${baseY} Z`
  const total = values.reduce((sum, value) => sum + value, 0) * 1_000_000
  const activePoint = active === null ? null : points[active]
  const activeValue = active === null ? null : values[active]

  const handleMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (values.length < 2) return
    const rect = event.currentTarget.getBoundingClientRect()
    if (!rect.width) return
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
    const index = Math.round((ratio * CHART_WIDTH - CHART_PAD_X) / step)
    setActive(Math.max(0, Math.min(values.length - 1, index)))
  }

  return (
    <div
      className="kd-chart-frame"
      onPointerMove={handleMove}
      onPointerLeave={() => setActive(null)}
    >
      <svg
        className="kd-chart"
        viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={`Grafik pendapatan harian ${values.length} hari terakhir. Total ${formatCompactRupiah(total)}.`}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--kd-accent)" stopOpacity="0.26" />
            <stop offset="100%" stopColor="var(--kd-accent)" stopOpacity="0.01" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((ratio) => (
          <line
            key={ratio}
            x1={CHART_PAD_X}
            x2={CHART_WIDTH - CHART_PAD_X}
            y1={CHART_HEIGHT - CHART_PAD_Y - ratio * (CHART_HEIGHT - CHART_PAD_Y * 2)}
            y2={CHART_HEIGHT - CHART_PAD_Y - ratio * (CHART_HEIGHT - CHART_PAD_Y * 2)}
            stroke="var(--kd-line)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <path className="kd-chart-area" d={area} fill={`url(#${gradientId})`} />
        <path
          className="kd-chart-line"
          d={line}
          fill="none"
          stroke="var(--kd-accent)"
          strokeWidth="2.4"
          pathLength={1}
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <circle
          className="kd-chart-dot"
          cx={last[0]}
          cy={last[1]}
          r="7"
          fill="none"
          stroke="var(--kd-accent)"
          strokeOpacity="0.25"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
        <circle
          className="kd-chart-dot"
          cx={last[0]}
          cy={last[1]}
          r="3.4"
          fill="var(--kd-accent)"
        />
        {activePoint ? (
          <>
            <line
              className="kd-chart-cross"
              x1={activePoint[0]}
              x2={activePoint[0]}
              y1={CHART_PAD_Y}
              y2={baseY}
              vectorEffect="non-scaling-stroke"
            />
            <circle
              cx={activePoint[0]}
              cy={activePoint[1]}
              r="4.2"
              fill="var(--kd-accent)"
              stroke="var(--kd-surface)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </>
        ) : null}
      </svg>
      {active !== null && activePoint && activeValue !== null ? (
        <div
          className="kd-chart-tip"
          style={{
            left: `${Math.min(88, Math.max(12, (activePoint[0] / CHART_WIDTH) * 100))}%`,
            top: `${(activePoint[1] / CHART_HEIGHT) * 100}%`,
          }}
        >
          <span>{startDay + active} Nov</span>
          <strong>{formatCompactRupiah(activeValue * 1_000_000)}</strong>
        </div>
      ) : null}
    </div>
  )
}

export function SaasExperience() {
  const [role, setRole] = useState<Role>("admin")
  const [view, setView] = useState<ViewId>("ringkasan")
  const [themeDark, setThemeDark] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [toast, setToast] = useState<Toast | null>(null)

  const [transactions, setTransactions] = useState<Transaction[]>(() =>
    sampleTransactions.map((transaction) => ({ ...transaction }))
  )
  const [users, setUsers] = useState<TeamUser[]>(() => sampleUsers.map((user) => ({ ...user })))

  const [query, setQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<"semua" | TransactionStatus>("semua")
  const [sort, setSort] = useState<SortState>({ key: "date", dir: "desc" })
  const [detailId, setDetailId] = useState<string | null>(null)
  const [userQuery, setUserQuery] = useState("")
  const [userRoleFilter, setUserRoleFilter] = useState<"semua" | Role>("semua")
  const [userStatusFilter, setUserStatusFilter] = useState<"semua" | UserStatus>("semua")

  const [range, setRange] = useState<Range>(30)
  const [refreshing, setRefreshing] = useState(false)
  const [chartNonce, setChartNonce] = useState(0)
  const [visitors] = useState(128)
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null)

  const [globalSearch, setGlobalSearch] = useState("")
  const [inviteOpen, setInviteOpen] = useState(false)
  const [inviteForm, setInviteForm] = useState<{ name: string; email: string; role: Role }>({
    name: "",
    email: "",
    role: "staf",
  })
  const [inviteErrors, setInviteErrors] = useState<{ name?: string; email?: string }>({})

  const searchRef = useRef<HTMLInputElement | null>(null)
  const menuButtonRef = useRef<HTMLButtonElement | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const detailDialogRef = useRef<HTMLDialogElement | null>(null)
  const inviteDialogRef = useRef<HTMLDialogElement | null>(null)
  const refreshTimerRef = useRef<number | null>(null)
  const toastIdRef = useRef(0)

  const visibleGroups = navGroups
    .map((group) => ({ ...group, items: group.items.filter((item) => can(role, item.permission)) }))
    .filter((group) => group.items.length > 0)

  const allowedItems = allNavItems.filter((item) => can(role, item.permission))
  const activeView: ViewId = allowedItems.some((item) => item.id === view) ? view : allowedItems[0]?.id ?? "ringkasan"
  const activeItem = allNavItems.find((item) => item.id === activeView)
  const activeGroup = navGroups.find((group) => group.items.some((item) => item.id === activeView))
  const canExport = can(role, "ekspor")
  const canEditTransactions = can(role, "ubah.transaksi")
  const canManageUsers = can(role, "kelola.pengguna")

  const notify = (message: string) => {
    toastIdRef.current += 1
    setToast({ id: toastIdRef.current, message })
  }

  useEffect(() => {
    const sync = () => setThemeDark(document.documentElement.classList.contains("dark"))
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        setSidebarCollapsed(window.localStorage.getItem("kd-sidebar-collapsed") === "1")
      } catch {
        /* localStorage tidak tersedia */
      }
    }, 0)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => setUpdatedAt(new Date()), 0)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 4600)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    if (!sidebarOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSidebarOpen(false)
    }
    const closeButton = closeButtonRef.current
    const menuButton = menuButtonRef.current
    document.addEventListener("keydown", onKeyDown)
    document.body.style.overflow = "hidden"
    closeButton?.focus()
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = ""
      menuButton?.focus()
    }
  }, [sidebarOpen])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const typing =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        searchRef.current?.focus()
        return
      }
      if (event.key === "/" && !typing) {
        event.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  useEffect(() => {
    const dialog = detailDialogRef.current
    if (!dialog) return
    if (detailId && !dialog.open) dialog.showModal()
    if (!detailId && dialog.open) dialog.close()
  }, [detailId])

  useEffect(() => {
    const dialog = inviteDialogRef.current
    if (!dialog) return
    if (inviteOpen && !dialog.open) dialog.showModal()
    if (!inviteOpen && dialog.open) dialog.close()
  }, [inviteOpen])

  useEffect(() => {
    return () => {
      if (refreshTimerRef.current) window.clearTimeout(refreshTimerRef.current)
    }
  }, [])

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.contains("dark")
    const next = isDark ? "light" : "dark"
    document.documentElement.classList.toggle("dark", next === "dark")
    document.documentElement.classList.toggle("light", next === "light")
    setThemeDark(next === "dark")
    try {
      localStorage.setItem("theme", next)
    } catch {
      /* localStorage tidak tersedia */
    }
  }

  const toggleCollapsed = () => {
    setSidebarCollapsed((current) => {
      const next = !current
      try {
        window.localStorage.setItem("kd-sidebar-collapsed", next ? "1" : "0")
      } catch {
        /* localStorage tidak tersedia */
      }
      return next
    })
  }

  const switchRole = (next: Role) => {
    setRole(next)
    const nextAllowed = allNavItems.filter((item) => can(next, item.permission))
    if (!nextAllowed.some((item) => item.id === view) && nextAllowed.length > 0) {
      setView(nextAllowed[0].id)
    }
    setUserRoleFilter("semua")
    setUserStatusFilter("semua")
    notify(`Beralih ke peran ${roleLabel[next]}. Menu dan aksi menyesuaikan izin.`)
  }

  const goTo = (id: ViewId) => {
    setView(id)
    setSidebarOpen(false)
    window.scrollTo({ top: 0 })
  }

  const refresh = () => {
    if (refreshing) return
    setRefreshing(true)
    refreshTimerRef.current = window.setTimeout(() => {
      setRefreshing(false)
      setUpdatedAt(new Date())
      setChartNonce((value) => value + 1)
      notify("Data contoh dimuat ulang.")
    }, 650)
  }

  const submitGlobalSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const keyword = globalSearch.trim()
    if (!keyword) {
      searchRef.current?.focus()
      return
    }
    setQuery(keyword)
    setStatusFilter("semua")
    setView("transaksi")
    setSidebarOpen(false)
    notify(`Mencari transaksi dengan kata kunci ini.`)
  }

  const rangeStart = range === 7 ? "2026-11-24" : "2026-11-01"
  const rangeStartDay = 30 - range + 1
  const rangeValues = revenueByDay.slice(-range)
  const rangeRevenue = rangeValues.reduce((sum, value) => sum + value, 0) * 1_000_000
  const peakValue = Math.max(...rangeValues) * 1_000_000
  const peakDay = rangeStartDay + rangeValues.indexOf(Math.max(...rangeValues))
  const rowsInRange = transactions.filter((transaction) => transaction.date.slice(0, 10) >= rangeStart)
  const avgTicket = rowsInRange.length
    ? rowsInRange.reduce((sum, transaction) => sum + transaction.amount, 0) / rowsInRange.length
    : 0
  const paidCount = rowsInRange.filter((transaction) => transaction.status === "lunas").length
  const pendingCount = rowsInRange.filter((transaction) => transaction.status === "menunggu").length

  const statusCounts = useMemo(
    () => ({
      semua: transactions.length,
      lunas: transactions.filter((transaction) => transaction.status === "lunas").length,
      menunggu: transactions.filter((transaction) => transaction.status === "menunggu").length,
      gagal: transactions.filter((transaction) => transaction.status === "gagal").length,
    }),
    [transactions]
  )

  const visibleTransactions = useMemo(() => {
    const keyword = query.trim().toLowerCase()
    const rows = transactions.filter((transaction) => {
      const matchStatus = statusFilter === "semua" || transaction.status === statusFilter
      const matchKeyword =
        keyword.length === 0 ||
        [transaction.id, transaction.customer, transaction.email, transaction.method, transaction.note].some(
          (value) => value.toLowerCase().includes(keyword)
        )
      return matchStatus && matchKeyword
    })
    return rows.sort((a, b) => {
      const factor = sort.dir === "asc" ? 1 : -1
      if (sort.key === "amount") return (a.amount - b.amount) * factor
      return a.date.localeCompare(b.date) * factor
    })
  }, [transactions, query, statusFilter, sort])

  const recentTransactions = useMemo(
    () => [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5),
    [transactions]
  )

  const userCounts = useMemo(
    () => ({
      semua: users.length,
      menunggu: users.filter((user) => user.status === "menunggu").length,
      aktif: users.filter((user) => user.status === "aktif").length,
      nonaktif: users.filter((user) => user.status === "nonaktif").length,
    }),
    [users]
  )

  const visibleUsers = useMemo(() => {
    const keyword = userQuery.trim().toLowerCase()
    return users.filter((user) => {
      const matchRole = userRoleFilter === "semua" || user.role === userRoleFilter
      const matchStatus = userStatusFilter === "semua" || user.status === userStatusFilter
      const matchKeyword =
        keyword.length === 0 || `${user.name} ${user.email}`.toLowerCase().includes(keyword)
      return matchRole && matchStatus && matchKeyword
    })
  }, [users, userQuery, userRoleFilter, userStatusFilter])

  const detail = detailId ? transactions.find((transaction) => transaction.id === detailId) ?? null : null
  const waitingUsers = users.filter((user) => user.status === "menunggu").length
  const inactiveUsers = users.filter((user) => user.status === "nonaktif").length

  const actionItems = [
    {
      key: "transaksi",
      count: pendingCount,
      title: `${pendingCount} transaksi menunggu`,
      body: "Verifikasi pembayaran sebelum jatuh tempo.",
      label: "Tinjau",
      action: () => {
        setQuery("")
        setStatusFilter("menunggu")
        setView("transaksi")
      },
    },
    ...(can(role, "lihat.pengguna")
      ? [
          {
            key: "undangan",
            count: waitingUsers,
            title: `${waitingUsers} undangan belum diterima`,
            body: "Kirim ulang atau aktifkan akun secara manual.",
            label: "Lihat",
            action: () => {
              setUserRoleFilter("semua")
              setUserStatusFilter("menunggu")
              setUserQuery("")
              setView("pengguna")
            },
          },
          {
            key: "nonaktif",
            count: inactiveUsers,
            title: `${inactiveUsers} akun nonaktif`,
            body: "Periksa apakah akses masih dibutuhkan.",
            label: "Periksa",
            action: () => {
              setUserRoleFilter("semua")
              setUserStatusFilter("nonaktif")
              setUserQuery("")
              setView("pengguna")
            },
          },
        ]
      : []),
  ].filter((item) => item.count > 0)

  const actionTotal = actionItems.reduce((sum, item) => sum + item.count, 0)

  const toggleSort = (key: SortKey) => {
    setSort((current) =>
      current.key === key ? { key, dir: current.dir === "asc" ? "desc" : "asc" } : { key, dir: "desc" }
    )
  }

  const clearFilters = () => {
    setQuery("")
    setStatusFilter("semua")
  }

  const setTransactionStatus = (id: string, next: TransactionStatus) => {
    if (!canEditTransactions) return
    setTransactions((current) =>
      current.map((transaction) => (transaction.id === id ? { ...transaction, status: next } : transaction))
    )
    notify(`${id} ditandai ${statusLabel[next].toLowerCase()}.`)
  }

  const exportTransactions = () => {
    if (!canExport) return
    const rows: (string | number)[][] = [
      ["ID", "Tanggal", "Pelanggan", "Email", "Metode", "Status", "Jumlah (IDR)"],
      ...visibleTransactions.map((transaction) => [
        transaction.id,
        formatDate(transaction.date),
        transaction.customer,
        transaction.email,
        transaction.method,
        statusLabel[transaction.status],
        transaction.amount,
      ]),
    ]
    downloadFile(`kendali-transaksi-${buildStamp()}.csv`, buildCsv(rows))
    notify(`${visibleTransactions.length} transaksi diekspor ke CSV.`)
  }

  const exportReport = () => {
    if (!canExport) return
    const rows: (string | number)[][] = [["Tanggal", "Pendapatan (IDR)"]]
    rangeValues.forEach((value, index) => {
      rows.push([`${rangeStartDay + index} Nov 2026`, Math.round(value * 1_000_000)])
    })
    rows.push(["Total", Math.round(rangeRevenue)])
    downloadFile(`kendali-ringkasan-${range}hari-${buildStamp()}.csv`, buildCsv(rows))
    notify(`Laporan ${range} hari diunduh sebagai CSV.`)
  }

  const openInvite = () => {
    setInviteForm({ name: "", email: "", role: "staf" })
    setInviteErrors({})
    setInviteOpen(true)
  }

  const submitInvite = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!canManageUsers) return
    const errors: { name?: string; email?: string } = {}
    const name = inviteForm.name.trim()
    const email = inviteForm.email.trim().toLowerCase()

    if (name.length < 2) errors.name = "Isi nama minimal 2 karakter."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Format email belum benar."
    } else if (users.some((user) => user.email.toLowerCase() === email)) {
      errors.email = "Email ini sudah terdaftar."
    }

    setInviteErrors(errors)
    if (errors.name || errors.email) {
      document.getElementById(errors.name ? "invite-name" : "invite-email")?.focus()
      return
    }

    const nextUser: TeamUser = {
      id: `USR-${String(users.length + 1).padStart(2, "0")}`,
      name,
      email,
      role: inviteForm.role,
      status: "menunggu",
      lastActive: "",
    }
    setUsers((current) => [nextUser, ...current])
    setInviteOpen(false)
    notify(`${nextUser.name} ditambahkan sebagai ${roleLabel[nextUser.role]} dengan status menunggu.`)
  }

  const changeUserRole = (id: string, next: Role) => {
    if (!canManageUsers) return
    const user = users.find((item) => item.id === id)
    if (!user || user.role === next) return
    setUsers((current) => current.map((item) => (item.id === id ? { ...item, role: next } : item)))
    notify(`${user.name} sekarang berperan sebagai ${roleLabel[next]}.`)
  }

  const toggleUserStatus = (user: TeamUser) => {
    if (!canManageUsers) return
    const next: UserStatus = user.status === "aktif" ? "nonaktif" : "aktif"
    setUsers((current) => current.map((item) => (item.id === user.id ? { ...item, status: next } : item)))
    notify(`${user.name} sekarang ${userStatusLabel[next].toLowerCase()}.`)
  }

  const overview = (
    <>
      <PageHead
        title="Ringkasan"
        description={`Pendapatan dan aktivitas ${range === 7 ? "7" : "30"} hari terakhir, dirangkum dari data contoh.`}
      >
        {canExport ? (
          <button type="button" className="kd-btn kd-btn--quiet" onClick={exportReport}>
            <IconDownload className="kd-icon" />
            Unduh laporan
          </button>
        ) : null}
        <button type="button" className="kd-btn kd-btn--primary" onClick={refresh} disabled={refreshing}>
          <IconRefresh className={`kd-icon${refreshing ? " kd-spin" : ""}`} />
          {refreshing ? "Memuat" : "Muat ulang"}
        </button>
      </PageHead>

      <div className="kd-grid">
        <div className="kd-stack">
          <article className="kd-card kd-revenue">
            <div className="kd-revenue-head">
              <div>
                <p className="kd-label">Pendapatan</p>
                <p className="kd-big">{formatCompactRupiah(rangeRevenue)}</p>
                <p className="kd-sub">
                  Rata-rata {formatCompactRupiah(rangeRevenue / range)} per hari. Puncak{" "}
                  {formatCompactRupiah(peakValue)} pada {peakDay} Nov.
                </p>
              </div>
              <div className="kd-segment" role="group" aria-label="Rentang waktu grafik">
                <button type="button" aria-pressed={range === 7} onClick={() => setRange(7)}>
                  7 hari
                </button>
                <button type="button" aria-pressed={range === 30} onClick={() => setRange(30)}>
                  30 hari
                </button>
              </div>
            </div>

            {refreshing ? (
              <div className="kd-chart-skeleton" aria-hidden="true" />
            ) : (
              <RevenueChart key={`${range}-${chartNonce}`} values={rangeValues} startDay={rangeStartDay} />
            )}

            <div className="kd-chart-axis" aria-hidden="true">
              <span>{rangeStartDay} Nov</span>
              <span>{rangeStartDay + Math.floor((range - 1) / 2)} Nov</span>
              <span>30 Nov</span>
            </div>
          </article>

          <div className="kd-metrics">
            <div className="kd-metric">
              <span className="kd-label">Transaksi</span>
              <strong>{rowsInRange.length}</strong>
              <span className="kd-sub">
                {paidCount} lunas, {pendingCount} menunggu
              </span>
            </div>
            <div className="kd-metric">
              <span className="kd-label">Rata-rata transaksi</span>
              <strong>{formatCompactRupiah(avgTicket)}</strong>
              <span className="kd-sub">dari {rowsInRange.length} baris pada rentang ini</span>
            </div>
            <div className="kd-metric">
              <span className="kd-label">Menunggu tindakan</span>
              <strong>{pendingCount}</strong>
              <span className="kd-sub">perlu verifikasi pembayaran</span>
            </div>
          </div>
        </div>

        <div className="kd-stack">
          <article className="kd-card">
            <div className="kd-card-head">
              <div>
                <h2>Perlu tindakan</h2>
                <p className="kd-sub">Diurutkan dari yang paling mendesak.</p>
              </div>
              <span className="kd-count">{actionTotal}</span>
            </div>
            {actionItems.length === 0 ? (
              <div className="kd-empty kd-empty--inline">
                <strong>Tidak ada yang menunggu</strong>
                <p>Semua transaksi pada rentang ini sudah selesai.</p>
              </div>
            ) : (
              <ul className="kd-actionlist">
                {actionItems.map((item) => (
                  <li key={item.key}>
                    <span className="kd-actionicon" aria-hidden="true">
                      <IconAlert className="kd-icon" />
                    </span>
                    <div>
                      <strong>{item.title}</strong>
                      <span>{item.body}</span>
                    </div>
                    <button type="button" className="kd-textbtn" onClick={item.action}>
                      {item.label}
                      <IconChevronRight className="kd-icon kd-icon--xs" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </article>

          <article className="kd-card kd-livecard">
            <div className="kd-card-head">
              <div>
                <h2>Pengunjung hari ini</h2>
                <p className="kd-sub">Angka contoh, bukan data kunjungan nyata.</p>
              </div>
            </div>
            <p className="kd-livenumber">{visitors}</p>
            <div className="kd-livefoot">
              <span className="kd-sub">Diperbarui {formatClock(updatedAt)}</span>
            </div>
          </article>
        </div>
      </div>

      <article className="kd-card kd-recent">
        <div className="kd-card-head">
          <div>
            <h2>Transaksi terbaru</h2>
            <p className="kd-sub">Lima pembayaran terakhir.</p>
          </div>
          <button type="button" className="kd-textbtn" onClick={() => goTo("transaksi")}>
            Lihat semua
            <IconChevronRight className="kd-icon kd-icon--xs" />
          </button>
        </div>
        <TransactionsTable rows={recentTransactions} onOpen={setDetailId} />
      </article>
    </>
  )

  const transactionsView = (
    <>
      <PageHead
        title="Transaksi"
        description={`${transactions.length} transaksi pada data contoh. Cari, tinjau, lalu perbarui statusnya.`}
      >
        {canExport ? (
          <button type="button" className="kd-btn kd-btn--primary" onClick={exportTransactions}>
            <IconDownload className="kd-icon" />
            Ekspor CSV
          </button>
        ) : null}
      </PageHead>

      <div className="kd-card kd-filters">
        <label className="kd-searchfield">
          <IconSearch className="kd-icon" />
          <span className="kd-sr">Cari transaksi</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari ID, pelanggan, atau metode"
          />
        </label>
        <div className="kd-chips" role="group" aria-label="Filter status transaksi">
          {statusFilters.map((status) => (
            <button
              key={status}
              type="button"
              aria-pressed={statusFilter === status}
              onClick={() => setStatusFilter(status)}
            >
              {status === "semua" ? "Semua" : statusLabel[status]}
              <span className="kd-chipcount">{statusCounts[status]}</span>
            </button>
          ))}
        </div>
      </div>

      <article className="kd-card kd-tablecard">
        <div className="kd-card-head">
          <div>
            <h2>Daftar transaksi</h2>
            <p className="kd-sub">
              {visibleTransactions.length} dari {transactions.length} baris ditampilkan.
            </p>
          </div>
          {query || statusFilter !== "semua" ? (
            <button type="button" className="kd-textbtn" onClick={clearFilters}>
              Hapus filter
            </button>
          ) : null}
        </div>
        <TransactionsTable
          rows={visibleTransactions}
          onOpen={setDetailId}
          sort={sort}
          onSort={toggleSort}
          onReset={clearFilters}
        />
      </article>

      {!canExport ? (
        <p className="kd-inlinenote">
          <IconLock className="kd-icon kd-icon--sm" />
          Peran Staf dapat melihat dan mencari transaksi, tetapi tidak dapat mengekspor data atau mengubah status.
        </p>
      ) : null}
    </>
  )

  const usersView = (
    <>
      <PageHead
        title="Pengguna"
        description={`${users.length} akun tim pada data contoh. Kelola peran, undangan, dan status akun.`}
      >
        {canManageUsers ? (
          <button type="button" className="kd-btn kd-btn--primary" onClick={openInvite}>
            <IconPlus className="kd-icon" />
            Tambah pengguna
          </button>
        ) : null}
      </PageHead>

      {!canManageUsers ? (
        <p className="kd-inlinenote">
          <IconLock className="kd-icon kd-icon--sm" />
          Peran Manajer dapat melihat daftar ini. Hanya Admin yang dapat menambah pengguna atau mengubah peran.
        </p>
      ) : null}

      <div className="kd-card kd-filters">
        <label className="kd-searchfield">
          <IconSearch className="kd-icon" />
          <span className="kd-sr">Cari pengguna</span>
          <input
            type="search"
            value={userQuery}
            onChange={(event) => setUserQuery(event.target.value)}
            placeholder="Cari nama atau email"
          />
        </label>
        <label className="kd-rolefilter">
          <span className="kd-sr">Filter peran</span>
          <span className="kd-selectwrap">
            <select
              value={userRoleFilter}
              onChange={(event) => setUserRoleFilter(event.target.value as "semua" | Role)}
            >
              <option value="semua">Semua peran</option>
              {roleOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
            <IconChevronRight className="kd-icon kd-icon--xs kd-selectchev" />
          </span>
        </label>
        <div className="kd-chips kd-userchips" role="group" aria-label="Filter status pengguna">
          {userStatusFilters.map((status) => (
            <button
              key={status}
              type="button"
              aria-pressed={userStatusFilter === status}
              onClick={() => setUserStatusFilter(status)}
            >
              {status === "semua" ? "Semua status" : userStatusLabel[status]}
              <span className="kd-chipcount">{userCounts[status]}</span>
            </button>
          ))}
        </div>
      </div>

      <article className="kd-card kd-tablecard">
        <div className="kd-card-head">
          <div>
            <h2>Daftar pengguna</h2>
            <p className="kd-sub">
              {visibleUsers.length} dari {users.length} akun ditampilkan.
            </p>
          </div>
          {canManageUsers ? (
            <span className="kd-tag">
              <IconLock className="kd-icon kd-icon--xs" />
              Admin
            </span>
          ) : null}
        </div>

        <div className="kd-table-wrap">
          <table className="kd-table kd-table--stack">
            <caption className="kd-sr">Daftar pengguna panel, data contoh</caption>
            <thead>
              <tr>
                <th scope="col">Nama</th>
                <th scope="col">Peran</th>
                <th scope="col">Status</th>
                <th scope="col">Terakhir aktif</th>
                <th scope="col">
                  <span className="kd-sr">Aksi</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {visibleUsers.map((user) => (
                <tr key={user.id}>
                  <td data-label="Nama">
                    <span className="kd-cust">
                      <strong>{user.name}</strong>
                      <span>{user.email}</span>
                    </span>
                  </td>
                  <td data-label="Peran">
                    {canManageUsers ? (
                      <span className="kd-selectwrap kd-selectwrap--inline">
                        <select
                          className="kd-select--inline"
                          value={user.role}
                          onChange={(event) => changeUserRole(user.id, event.target.value as Role)}
                          aria-label={`Peran ${user.name}`}
                        >
                          {roleOptions.map((option) => (
                            <option key={option.id} value={option.id}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                        <IconChevronRight className="kd-icon kd-icon--xs kd-selectchev" />
                      </span>
                    ) : (
                      roleLabel[user.role]
                    )}
                  </td>
                  <td data-label="Status">
                    <span className={`kd-status kd-status--${user.status}`}>
                      <span className="kd-status-dot" aria-hidden="true" />
                      {userStatusLabel[user.status]}
                    </span>
                  </td>
                  <td data-label="Terakhir aktif">{formatDateTime(user.lastActive)}</td>
                  <td data-label="Aksi">
                    {canManageUsers ? (
                      <button
                        type="button"
                        className="kd-btn kd-btn--quiet kd-btn--xs"
                        onClick={() => toggleUserStatus(user)}
                      >
                        {user.status === "aktif" ? "Nonaktifkan" : "Aktifkan"}
                      </button>
                    ) : (
                      <span className="kd-mutedtext">Hanya lihat</span>
                    )}
                  </td>
                </tr>
              ))}
              {visibleUsers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="kd-emptycell">
                    <div className="kd-empty">
                      <strong>Tidak ada pengguna yang cocok</strong>
                      <p>Ubah kata kunci atau pilih peran lain untuk melihat akun tim.</p>
                      <button
                        type="button"
                        className="kd-btn kd-btn--quiet kd-btn--small"
                        onClick={() => {
                          setUserQuery("")
                          setUserRoleFilter("semua")
                          setUserStatusFilter("semua")
                        }}
                      >
                        Hapus filter
                      </button>
                    </div>
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </article>
    </>
  )

  const rolesView = (
    <>
      <PageHead
        title="Peran & izin"
        description="Apa yang bisa dilakukan tiap peran, dan menu apa yang muncul untuk mereka."
      >
        <span className="kd-tag">
          <IconLock className="kd-icon kd-icon--xs" />
          Berlapis tiga
        </span>
      </PageHead>

      <div className="kd-rolecards">
        {roleOptions.map((option) => {
          const members = users.filter((user) => user.role === option.id).length
          const isActive = role === option.id
          return (
            <article key={option.id} className={`kd-card kd-rolecard${isActive ? " is-active" : ""}`}>
              <div className="kd-rolecard-head">
                <h2>{option.label}</h2>
                {isActive ? <span className="kd-tag">Dipakai</span> : null}
              </div>
              <p>{option.description}</p>
              <p className="kd-sub">
                {members} pengguna. {option.scope}.
              </p>
              <button
                type="button"
                className="kd-btn kd-btn--quiet kd-btn--small"
                onClick={() => switchRole(option.id)}
                disabled={isActive}
              >
                {isActive ? "Peran aktif" : "Coba peran ini"}
              </button>
            </article>
          )
        })}
      </div>

      <article className="kd-card kd-matrixcard">
        <div className="kd-card-head">
          <div>
            <h2>Matriks izin</h2>
            <p className="kd-sub">Perubahan peran langsung berlaku pada panel demo ini.</p>
          </div>
        </div>
        <div className="kd-table-wrap">
          <table className="kd-table kd-matrix">
            <caption className="kd-sr">Izin tiap peran</caption>
            <thead>
              <tr>
                <th scope="col">Izin</th>
                {roleOptions.map((option) => (
                  <th key={option.id} scope="col">
                    {option.label}
                    {role === option.id ? <span className="kd-nowmark">dipakai</span> : null}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {permissionMatrix.map((row) => (
                <tr key={row.permission}>
                  <th scope="row">{row.label}</th>
                  {roleOptions.map((option) => {
                    const allowed = can(option.id, row.permission)
                    return (
                      <td key={option.id} className="kd-matrixcell">
                        {allowed ? (
                          <IconCheck className="kd-icon kd-icon--sm kd-yes" />
                        ) : (
                          <IconMinus className="kd-icon kd-icon--sm kd-no" />
                        )}
                        <span className="kd-sr">{allowed ? "Diizinkan" : "Tidak diizinkan"}</span>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>

      <p className="kd-inlinenote">
        <IconLock className="kd-icon kd-icon--sm" />
        Coba ganti peran di kanan atas. Menu, tombol ekspor, dan aksi transaksi ikut menyesuaikan.
      </p>
    </>
  )

  const viewContent = {
    ringkasan: overview,
    transaksi: transactionsView,
    pengguna: usersView,
    peran: rolesView,
  }[activeView]

  return (
    <div className="kd-app">
      <a className="kd-skip" href="#kd-main">
        Lewati ke konten utama
      </a>

      <button
        type="button"
        className="kd-overlay"
        tabIndex={-1}
        aria-label="Tutup menu navigasi"
        onClick={() => setSidebarOpen(false)}
        data-open={sidebarOpen}
      />

      <aside
        id="kd-sidebar"
        className="kd-sidebar"
        data-open={sidebarOpen}
        data-collapsed={sidebarCollapsed}
        aria-label="Navigasi panel"
      >
        <div className="kd-brand">
          <span className="kd-brandmark" aria-hidden="true">
            <IconMark />
          </span>
          <span className="kd-brandtext">
            <strong>kendali</strong>
            <span>Panel operasional</span>
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            className="kd-iconbtn kd-sidebar-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Tutup menu navigasi"
          >
            <IconClose className="kd-icon" />
          </button>
        </div>

        <nav className="kd-nav" aria-label="Menu utama">
          {visibleGroups.map((group) => (
            <div key={group.label} className="kd-navgroup">
              <p className="kd-navlabel">{group.label}</p>
              <ul>
                {group.items.map((item) => {
                  const isActive = activeView === item.id
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        className="kd-navlink"
                        aria-current={isActive ? "page" : undefined}
                        aria-label={item.label}
                        onClick={() => goTo(item.id)}
                        title={item.label}
                      >
                        <ViewIcon id={item.id} className="kd-icon" />
                        <span>{item.label}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="kd-sidebar-foot">
          <p className="kd-sidebar-note">Semua angka dan baris pada panel ini adalah data contoh.</p>
        </div>
      </aside>

      <div className="kd-shell">
        <header className="kd-topbar">
          <button
            ref={menuButtonRef}
            type="button"
            className="kd-iconbtn kd-menubtn"
            onClick={() => setSidebarOpen(true)}
            aria-label="Buka menu navigasi"
            aria-expanded={sidebarOpen}
            aria-controls="kd-sidebar"
          >
            <IconMenu className="kd-icon" />
          </button>

          <button
            type="button"
            className="kd-iconbtn kd-collapsebtn"
            onClick={toggleCollapsed}
            aria-expanded={!sidebarCollapsed}
            aria-controls="kd-sidebar"
            aria-label={sidebarCollapsed ? "Perbesar navigasi" : "Perkecil navigasi"}
            title={sidebarCollapsed ? "Perbesar navigasi" : "Perkecil navigasi"}
          >
            <IconSidebar className="kd-icon" />
          </button>

          <div className="kd-crumb">
            <span className="kd-crumb-product">Kendali</span>
            <IconChevronRight className="kd-icon kd-icon--xs kd-crumb-sep" />
            <span className="kd-crumb-group">{activeGroup?.label}</span>
            <IconChevronRight className="kd-icon kd-icon--xs kd-crumb-sep" />
            <span className="kd-crumb-current" aria-current="page">
              {activeItem?.label}
            </span>
          </div>

          <form className="kd-topsearch" role="search" onSubmit={submitGlobalSearch}>
            <IconSearch className="kd-icon" />
            <input
              ref={searchRef}
              type="search"
              value={globalSearch}
              onChange={(event) => setGlobalSearch(event.target.value)}
              placeholder="Cari transaksi atau pelanggan"
              aria-label="Cari transaksi atau pelanggan"
              aria-keyshortcuts="Control+K"
            />
            <kbd aria-hidden="true">Ctrl K</kbd>
          </form>

          <div className="kd-topactions">
            <span className="kd-demotag" title="Angka dan baris pada panel ini adalah data contoh.">
              Data contoh
            </span>
            <button
              type="button"
              className="kd-iconbtn"
              onClick={toggleTheme}
              aria-label={themeDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
              title={themeDark ? "Mode terang" : "Mode gelap"}
            >
              {themeDark ? <IconSun className="kd-icon" /> : <IconMoon className="kd-icon" />}
            </button>
            <span className="kd-selectwrap kd-roleselect">
              <select
                value={role}
                onChange={(event) => switchRole(event.target.value as Role)}
                aria-label="Peran aktif"
              >
                {roleOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
              <IconChevronRight className="kd-icon kd-icon--xs kd-selectchev" />
            </span>
            <div className="kd-userchip" title="Akun demo, data contoh">
              <span className="kd-avatar" aria-hidden="true">
                {initials("Rani Puspita")}
              </span>
              <span className="kd-userchip-text">
                <strong>Rani Puspita</strong>
                <span>{roleLabel[role]}</span>
              </span>
            </div>
          </div>
        </header>

        <div id="kd-main" className="kd-content" tabIndex={-1}>
          {viewContent}
        </div>
      </div>

      <dialog
        ref={detailDialogRef}
        className="kd-dialog"
        aria-labelledby="kd-detail-title"
        onClose={() => setDetailId(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setDetailId(null)
        }}
      >
        {detail ? (
          <div className="kd-dialog-inner">
            <header className="kd-dialog-head">
              <div>
                <p className="kd-label">Detail transaksi</p>
                <h2 id="kd-detail-title" className="kd-mono">
                  {detail.id}
                </h2>
              </div>
              <button
                type="button"
                className="kd-iconbtn"
                onClick={() => setDetailId(null)}
                aria-label="Tutup detail transaksi"
              >
                <IconClose className="kd-icon" />
              </button>
            </header>

            <StatusBadge status={detail.status} />

            <dl className="kd-dl">
              <div>
                <dt>Pelanggan</dt>
                <dd>
                  {detail.customer}
                  <span>{detail.email}</span>
                </dd>
              </div>
              <div>
                <dt>Tanggal</dt>
                <dd>{formatDateTime(detail.date)}</dd>
              </div>
              <div>
                <dt>Metode</dt>
                <dd>{detail.method}</dd>
              </div>
              <div>
                <dt>Jumlah</dt>
                <dd className="kd-num">{formatRupiah(detail.amount)}</dd>
              </div>
            </dl>

            <p className="kd-note">{detail.note}</p>

            {!canEditTransactions ? (
              <p className="kd-inlinenote">
                <IconLock className="kd-icon kd-icon--sm" />
                Peran {roleLabel[role]} hanya dapat melihat detail transaksi.
              </p>
            ) : null}

            <footer className="kd-dialog-actions">
              <button type="button" className="kd-btn kd-btn--quiet" onClick={() => setDetailId(null)}>
                Tutup
              </button>
              {canEditTransactions && detail.status === "menunggu" ? (
                <>
                  <button
                    type="button"
                    className="kd-btn kd-btn--quiet"
                    onClick={() => {
                      setTransactionStatus(detail.id, "gagal")
                      setDetailId(null)
                    }}
                  >
                    Tandai gagal
                  </button>
                  <button
                    type="button"
                    className="kd-btn kd-btn--primary"
                    onClick={() => {
                      setTransactionStatus(detail.id, "lunas")
                      setDetailId(null)
                    }}
                  >
                    <IconCheck className="kd-icon" />
                    Tandai lunas
                  </button>
                </>
              ) : null}
              {canEditTransactions && detail.status === "gagal" ? (
                <button
                  type="button"
                  className="kd-btn kd-btn--primary"
                  onClick={() => {
                    setTransactionStatus(detail.id, "menunggu")
                    setDetailId(null)
                  }}
                >
                  <IconRefresh className="kd-icon" />
                  Coba ulang
                </button>
              ) : null}
            </footer>
          </div>
        ) : null}
      </dialog>

      <dialog
        ref={inviteDialogRef}
        className="kd-dialog"
        aria-labelledby="kd-invite-title"
        onClose={() => setInviteOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setInviteOpen(false)
        }}
      >
        <div className="kd-dialog-inner">
          <header className="kd-dialog-head">
            <div>
              <p className="kd-label">Akses tim</p>
              <h2 id="kd-invite-title">Tambah pengguna</h2>
            </div>
            <button
              type="button"
              className="kd-iconbtn"
              onClick={() => setInviteOpen(false)}
              aria-label="Tutup form tambah pengguna"
            >
              <IconClose className="kd-icon" />
            </button>
          </header>

          <form className="kd-form" onSubmit={submitInvite} noValidate>
            <div className="kd-field">
              <label htmlFor="invite-name">Nama lengkap</label>
              <input
                id="invite-name"
                value={inviteForm.name}
                onChange={(event) => {
                  const value = event.target.value
                  setInviteForm((current) => ({ ...current, name: value }))
                  if (inviteErrors.name) setInviteErrors((current) => ({ ...current, name: undefined }))
                }}
                placeholder="Nama pengguna"
                autoComplete="name"
                aria-invalid={Boolean(inviteErrors.name)}
                aria-describedby={inviteErrors.name ? "invite-name-error" : undefined}
              />
              {inviteErrors.name ? (
                <p id="invite-name-error" className="kd-error">
                  {inviteErrors.name}
                </p>
              ) : null}
            </div>

            <div className="kd-field">
              <label htmlFor="invite-email">Email</label>
              <input
                id="invite-email"
                type="email"
                value={inviteForm.email}
                onChange={(event) => {
                  const value = event.target.value
                  setInviteForm((current) => ({ ...current, email: value }))
                  if (inviteErrors.email) setInviteErrors((current) => ({ ...current, email: undefined }))
                }}
                placeholder="nama@perusahaan.example"
                autoComplete="email"
                aria-invalid={Boolean(inviteErrors.email)}
                aria-describedby={inviteErrors.email ? "invite-email-error" : undefined}
              />
              {inviteErrors.email ? (
                <p id="invite-email-error" className="kd-error">
                  {inviteErrors.email}
                </p>
              ) : null}
            </div>

            <div className="kd-field">
              <label htmlFor="invite-role">Peran</label>
              <span className="kd-selectwrap">
                <select
                  id="invite-role"
                  value={inviteForm.role}
                  onChange={(event) =>
                    setInviteForm((current) => ({ ...current, role: event.target.value as Role }))
                  }
                >
                  {roleOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <IconChevronRight className="kd-icon kd-icon--xs kd-selectchev" />
              </span>
              <p className="kd-hint">Peran menentukan menu dan aksi yang terlihat setelah akun aktif.</p>
            </div>

            <footer className="kd-form-actions">
              <button type="button" className="kd-btn kd-btn--quiet" onClick={() => setInviteOpen(false)}>
                Batal
              </button>
              <button type="submit" className="kd-btn kd-btn--primary">
                Tambahkan
              </button>
            </footer>
          </form>
        </div>
      </dialog>

      {toast ? (
        <div key={toast.id} className="kd-toast" role="status">
          <IconCheck className="kd-icon kd-toast-icon" />
          <p>{toast.message}</p>
          <button type="button" className="kd-toast-close" onClick={() => setToast(null)} aria-label="Tutup notifikasi">
            <IconClose className="kd-icon kd-icon--xs" />
          </button>
        </div>
      ) : null}
    </div>
  )
}
