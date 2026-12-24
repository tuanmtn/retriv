import { useEffect, useRef, useState } from "react"
import type { MouseEvent, PointerEvent, TouchEvent } from "react"

/* ── Media ──────────────────────────────────────────────────────────────── */
const ASSET_BASE = "/retriv"
const HERO_BG_URL = `${ASSET_BASE}/hero-bg.webp`
const FOOTER_BG_URL = "/ecosystem-vnf/img/bg-footer.jpg"

type Lang = "vi" | "en"
type StreamId = "protein" | "mix" | "lipid"

/* Hero intro videos hosted on Vimeo (iframe embed). Update IDs here when needed. */
const HERO_VIMEO: Record<Lang, string> = {
  vi: "1257722814",
  en: "1257722815",
}

/* ── Static copy ─────────────────────────────────────────────────────────── */
const T = {
  vi: {
    brandId: "RETRIV™ · THÀNH VIÊN CỦA VNF",
    navAbout: "Giới thiệu",
    navApp: "Ứng dụng",
    navVision: "Định hướng",
    navConnect: "Kết nối",
    headline1: "THU HỒI DINH DƯỠNG",
    headline2: "HỒI SINH GIÁ TRỊ",
    descMain: "Thu hồi dinh dưỡng từ nước thải sản xuất,",
    descTail: "hướng đến kinh tế tuần hoàn.",
    discover: "Khám phá RetriV™",
    connect: "Kết nối với chúng tôi",
    videoTitle: "Video giới thiệu RetriV™",
    videoPending: "Video giới thiệu đang được cập nhật",
    videoBadge: "Sắp ra mắt",
    videoNotice:
      "Video giới thiệu phiên bản VN/EN đang được hoàn thiện và sẽ sớm được cập nhật tại đây.",
    close: "Đóng",
    aboutEyebrow: "GIỚI THIỆU",
    aboutTitle: "Giới thiệu RetriV™",
    aboutText:
      "RetriV™ là giải pháp thu hồi dinh dưỡng thế hệ mới, giúp thu hồi đạm và chất béo từ nước thải chế biến thực phẩm ngay tại nguồn. Nguồn dinh dưỡng này có thể được tái ứng dụng để tạo giá trị kinh tế và giảm gánh nặng môi trường.",
    loopAlt: "Vòng tuần hoàn thu hồi dinh dưỡng – bản tiếng Việt",
    appEyebrow: "LĨNH VỰC ỨNG DỤNG",
    appTitle: "Lĩnh vực ứng dụng",
    streamHeading: "Dòng thải",
    industryHeading: "Ứng dụng tiềm năng",
    protein: "Đạm",
    proteinSub: "Surimi · Tempura · Thủy sản",
    mix: "Hỗn hợp",
    mixSub: "Giết mổ · Sữa",
    lipid: "Béo",
    lipidSub: "Dầu dừa · Dầu thực vật · Chocolate",
    swipeMore: "Lướt xem thêm",
    visionEyebrow: "ĐỊNH HƯỚNG PHÁT TRIỂN",
    visionTitle: "Tiếp nối tư duy tuần hoàn từ VNF",
    visionText:
      "Kế thừa nền tảng công nghệ sinh học và định hướng sản xuất không chất thải của Vietnam Food (VNF), RetriV™ mở rộng hành trình nâng tầm giá trị từ nguồn phụ phẩm sang dòng thải sản xuất, hướng đến mô hình sản xuất tuần hoàn.",
    viewMore: "Xem thêm",
    galleryTitle: "Đội ngũ RetriV™",
    prize0: "Giải Nhất",
    scope0Prefix: "Hạng mục",
    scope0A: "Kinh tế tuần hoàn",
    scope0B: "& Quản lý chất thải",
    prize1: "Giải Nhất",
    scope1: "Chung kết quốc gia Việt Nam",
    connectEyebrow: "KÊNH THÔNG TIN CHÍNH THỨC",
    connectTitle: "Kết nối cùng RetriV™",
    connectText:
      "Cập nhật những câu chuyện, giải pháp và sáng kiến mới nhất từ RetriV™.",
    website: "Khám phá website RetriV™",
    footSalesTitle: "LIÊN HỆ KINH DOANH",
    footSalesNote: "(Mobile, Viber, Zalo, WhatsApp, FB Messenger)",
    footHeadTitle: "TRỤ SỞ CHÍNH",
    footAddress:
      "2A Phan Kế Bính, Phường Tân Định, Thành phố Hồ Chí Minh, Việt Nam",
    footCopyright:
      "Copyright © 2026 RetriV™ – Vietnam Food JSC. Bảo lưu mọi quyền.",
    prevApp: "Ứng dụng trước",
    nextApp: "Ứng dụng tiếp theo",
    prevPhoto: "Ảnh trước",
    nextPhoto: "Ảnh tiếp theo",
  },
  en: {
    brandId: "RETRIV™ · A MEMBER OF VNF",
    navAbout: "About",
    navApp: "Applications",
    navVision: "Vision",
    navConnect: "Connect",
    headline1: "RETRIEVE THE FLOW",
    headline2: "RENEW THE GLOW",
    descMain: "Recovering nutrients from industrial wastewater",
    descTail: "for a circular economy.",
    discover: "Discover RetriV™",
    connect: "Connect with us",
    videoTitle: "RetriV™ – Introduction Video",
    videoPending: "Introduction video pending",
    videoBadge: "Coming soon",
    videoNotice:
      "The VN/EN introduction video is currently being finalized and will be available here soon.",
    close: "Close",
    aboutEyebrow: "ABOUT RETRIV™",
    aboutTitle: "About RetriV™",
    aboutText:
      "RetriV™ is a next-generation solution that recovers proteins and fats from food-processing wastewater at the source. Recovered nutrients can be reused to create economic value and reduce environmental impacts.",
    loopAlt: "Nutrient recovery loop – English version",
    appEyebrow: "APPLICATIONS",
    appTitle: "Applications",
    streamHeading: "Waste streams",
    industryHeading: "Potential applications",
    protein: "Protein",
    proteinSub: "Surimi · Tempura · Seafood",
    mix: "Mix",
    mixSub: "Slaughter · Dairy",
    lipid: "Lipid",
    lipidSub: "Coconut · Vegetable oil · Chocolate",
    swipeMore: "See next",
    visionEyebrow: "OUR VISION",
    visionTitle: "Extending VNF's circular vision",
    visionText:
      "Building on Vietnam Food (VNF)’s biotechnology expertise and zero-waste vision, RetriV™ extends resource valorization from by-products to production waste streams, advancing circular production.",
    viewMore: "View more",
    galleryTitle: "RetriV™ team",
    prize0: "First Prize",
    scope0Prefix: "Category",
    scope0A: "Circular Economy",
    scope0B: "& Waste Management",
    prize1: "First Prize",
    scope1: "Vietnam National Final",
    connectEyebrow: "OFFICIAL CHANNELS",
    connectTitle: "Connect with RetriV™",
    connectText:
      "Discover the latest stories, solutions and initiatives from RetriV™.",
    website: "Explore RetriV™'s website",
    footSalesTitle: "CONTACT SALES",
    footSalesNote: "(Mobile, Viber, Zalo, WhatsApp, FB Messenger)",
    footHeadTitle: "HEADQUARTERS",
    footAddress: "2A Phan Ke Binh, Tan Dinh Ward, Ho Chi Minh City, Viet Nam",
    footCopyright:
      "Copyright © 2026 RetriV™ – Vietnam Food JSC. All rights reserved.",
    prevApp: "Previous application",
    nextApp: "Next application",
    prevPhoto: "Previous photo",
    nextPhoto: "Next photo",
  },
} as const

/* ── Applications & Team data ────────────────────────────────────────────── */
const INDUSTRIES: ReadonlyArray<{
  key: string
  group: StreamId
  image: string
  label: Record<Lang, string>
}> = [
  {
    key: "surimi",
    group: "protein",
    image: `${ASSET_BASE}/industry-surimi.webp`,
    label: { vi: "Surimi", en: "Surimi" },
  },
  {
    key: "tempura",
    group: "protein",
    image: `${ASSET_BASE}/industry-tempura.webp`,
    label: { vi: "Tempura", en: "Tempura" },
  },
  {
    key: "seafood",
    group: "protein",
    image: `${ASSET_BASE}/industry-seafood.webp`,
    label: { vi: "Thủy sản", en: "Seafood" },
  },
  {
    key: "slaughter",
    group: "mix",
    image: `${ASSET_BASE}/industry-slaughter.webp`,
    label: { vi: "Giết mổ gia súc, gia cầm", en: "Meat & poultry slaughter" },
  },
  {
    key: "dairy",
    group: "mix",
    image: `${ASSET_BASE}/industry-dairy.webp`,
    label: { vi: "Sữa", en: "Dairy" },
  },
  {
    key: "coconut",
    group: "lipid",
    image: `${ASSET_BASE}/industry-coconut.webp`,
    label: { vi: "Dầu dừa", en: "Coconut oil" },
  },
  {
    key: "vegetable",
    group: "lipid",
    image: `${ASSET_BASE}/industry-vegetable.webp`,
    label: { vi: "Dầu thực vật", en: "Vegetable oil" },
  },
  {
    key: "chocolate",
    group: "lipid",
    image: `${ASSET_BASE}/industry-chocolate.webp`,
    label: { vi: "Chocolate", en: "Chocolate" },
  },
]

const TEAM_PHOTOS: ReadonlyArray<{
  image: string
  title: Record<Lang, string>
}> = [
  {
    image: `${ASSET_BASE}/team-1.webp`,
    title: {
      vi: "Đội ngũ VNF và RetriV™ tại Net Zero Challenge 2025",
      en: "VNF and RetriV™ at Net Zero Challenge 2025",
    },
  },
  {
    image: `${ASSET_BASE}/team-2.webp`,
    title: { vi: "Đội ngũ RetriV™", en: "RetriV™ team" },
  },
  {
    image: `${ASSET_BASE}/team-3.webp`,
    title: { vi: "Đội ngũ RetriV™", en: "RetriV™ team" },
  },
  {
    image: `${ASSET_BASE}/team-4.webp`,
    title: { vi: "Đội ngũ RetriV™", en: "RetriV™ team" },
  },
  {
    image: `${ASSET_BASE}/team-5.webp`,
    title: { vi: "Đội ngũ tại InnoEx", en: "Team at InnoEx" },
  },
]

/* ── Inline SVG helpers ──────────────────────────────────────────────────── */
function LaurelSvg({ gradId }: { gradId: string }) {
  return (
    <svg viewBox="0 0 72 134" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#e6c76b" />
          <stop offset=".42" stopColor="#b58939" />
          <stop offset=".7" stopColor="#e7c576" />
          <stop offset="1" stopColor="#926923" />
        </linearGradient>
      </defs>
      <path
        d="M66 126 C14 112 5 69 36 10"
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      {[
        "translate(30 20) rotate(-21) scale(0.87)",
        "translate(24 34) rotate(-34) scale(1)",
        "translate(19 49) rotate(-54) scale(1.03)",
        "translate(18 65) rotate(-66) scale(1.05)",
        "translate(23 81) rotate(-82) scale(1.04)",
        "translate(33 96) rotate(-99) scale(1.05)",
        "translate(45 108) rotate(-115) scale(0.98)",
        "translate(57 117) rotate(-126) scale(0.8)",
      ].map((tr, idx) => (
        <g key={idx} transform={tr}>
          <path d="M0 2 Q-17 -6 -12 -25 Q2 -16 0 2Z" fill={`url(#${gradId})`} />
          <path d="M1 4 Q18 -4 13 -22 Q-1 -13 1 4Z" fill={`url(#${gradId})`} />
          <path
            d="M-1 0 L-10 -17 M2 1 L11 -15"
            fill="none"
            stroke="#f9e3a5"
            strokeWidth=".55"
            opacity=".65"
          />
        </g>
      ))}
    </svg>
  )
}

function CupSvg({ gradId }: { gradId: string }) {
  const sheenId = `${gradId}-sheen`
  const glowId = `${gradId}-glow`
  return (
    <svg viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF7C8" />
          <stop offset="28%" stopColor="#F6D165" />
          <stop offset="55%" stopColor="#D49722" />
          <stop offset="80%" stopColor="#F7D97E" />
          <stop offset="100%" stopColor="#8E5B0E" />
        </linearGradient>
        <linearGradient id={sheenId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity=".85" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={glowId} cx="50%" cy="42%" r="50%">
          <stop offset="0%" stopColor="#FFE98F" stopOpacity=".55" />
          <stop offset="60%" stopColor="#F5C84B" stopOpacity=".18" />
          <stop offset="100%" stopColor="#F5C84B" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft golden aura behind cup */}
      <circle cx="36" cy="34" r="32" fill={`url(#${glowId})`} />

      {/* Handles */}
      <path
        d="M21 17H10v8c0 9.5 6.5 14.5 16.5 15.5 M51 17h11v8c0 9.5-6.5 14.5-16.5 15.5"
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="4.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* Chalice body & pedestal */}
      <path
        d="M20 11h32l-2 22q-1 13.5-11.5 16.5v8.5h9v5.5H24.5V58h9v-8.5Q23 46.5 22 33z"
        fill={`url(#${gradId})`}
        stroke="#A87114"
        strokeWidth=".85"
      />

      {/* Glossy metallic highlight streak */}
      <path
        d="M24 14h6l-1.2 19q-.6 8 4 12.5-6.5-3.5-7.5-12.5z"
        fill={`url(#${sheenId})`}
        opacity=".7"
      />

      {/* Rim & base bevel highlights */}
      <path
        d="M22 13h28M27 60.5h18"
        stroke="#FFF9D6"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Radiant center star */}
      <path
        d="m36 18 3.2 7.2 7.8.6-5.9 5.1 1.8 7.6-6.9-4.2-6.9 4.2 1.8-7.6-5.9-5.1 7.8-.6z"
        fill="#FFFBE6"
        stroke="#E8B838"
        strokeWidth=".6"
      />

      {/* Top sparkle */}
      <path
        className="rt-sparkle rt-sparkle--1"
        d="M54 7 L55.2 10 L58.2 11.2 L55.2 12.4 L54 15.4 L52.8 12.4 L49.8 11.2 L52.8 10 Z"
        fill="#FFF5BD"
      />
    </svg>
  )
}

/* ── Page Component ──────────────────────────────────────────────────────── */
export default function Retriv_1() {
  const [lang, setLang] = useState<Lang>("vi")
  const [activeStream, setActiveStream] = useState<StreamId>("protein")
  const [industryIndex, setIndustryIndex] = useState(0)
  const [industryPaused, setIndustryPaused] = useState(false)
  const [teamIndex, setTeamIndex] = useState(0)
  const [teamPaused, setTeamPaused] = useState(false)
  const [teamDragging, setTeamDragging] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [isHiding, setIsHiding] = useState(false)

  const industryPanelRef = useRef<HTMLDivElement>(null)
  const industryVisibleRef = useRef(true)
  const industryFrameRef = useRef<HTMLDivElement>(null)
  const teamSectionVisibleRef = useRef(true)
  const teamCarouselRef = useRef<HTMLDivElement>(null)
  const teamDragStartRef = useRef<{ x: number; y: number; pointerId: number } | null>(null)
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)

  const t = T[lang]
  const visibleIndustryIndices = INDUSTRIES.map((d, i) =>
    d.group === activeStream ? i : -1
  ).filter((i) => i >= 0)

  const safeIndustryIndex = visibleIndustryIndices.includes(industryIndex)
    ? industryIndex
    : visibleIndustryIndices[0]
  const currentIndustry = INDUSTRIES[safeIndustryIndex]
  const currentTeam = TEAM_PHOTOS[teamIndex]

  const selectStream = (stream: StreamId) => {
    setActiveStream(stream)
    const firstIdx = INDUSTRIES.findIndex((d) => d.group === stream)
    if (firstIdx >= 0) setIndustryIndex(firstIdx)
  }

  const stepIndustry = (delta: number) => {
    const pos = visibleIndustryIndices.indexOf(safeIndustryIndex)
    const nextPos =
      (pos + delta + visibleIndustryIndices.length) %
      visibleIndustryIndices.length
    setIndustryIndex(visibleIndustryIndices[nextPos])
  }

  const stepTeam = (delta: number) => {
    setTeamIndex((prev) => (prev + delta + TEAM_PHOTOS.length) % TEAM_PHOTOS.length)
  }

  const handleTeamPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return
    teamDragStartRef.current = { x: e.clientX, y: e.clientY, pointerId: e.pointerId }
    setTeamDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handleTeamPointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    const start = teamDragStartRef.current
    teamDragStartRef.current = null
    setTeamDragging(false)
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    if (!start) return
    const dx = e.clientX - start.x
    const dy = e.clientY - start.y
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      stepTeam(dx > 0 ? -1 : 1)
    }
  }

  const handleTouchStart = (e: TouchEvent) => {
    touchStartRef.current = {
      x: e.changedTouches[0].clientX,
      y: e.changedTouches[0].clientY,
    }
  }

  const handleTouchEnd = (
    e: TouchEvent,
    onPrev: () => void,
    onNext: () => void
  ) => {
    const start = touchStartRef.current
    touchStartRef.current = null
    if (!start) return
    const dx = e.changedTouches[0].clientX - start.x
    const dy = e.changedTouches[0].clientY - start.y
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx > 0) onPrev()
      else onNext()
    }
  }

  /* Subtle fade-in when switching industry photo */
  useEffect(() => {
    const el = industryFrameRef.current
    if (!el) return
    el.classList.remove("rt-fade-in")
    void el.offsetWidth
    el.classList.add("rt-fade-in")
  }, [safeIndustryIndex])

  /* Industry carousel auto-play */
  useEffect(() => {
    const el = industryPanelRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        industryVisibleRef.current = entries[0]?.isIntersecting ?? false
      },
      { threshold: 0.25 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (industryPaused) return
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (mql.matches) return
    const indices = INDUSTRIES.map((d, i) =>
      d.group === activeStream ? i : -1
    ).filter((i) => i >= 0)
    if (indices.length <= 1) return
    const id = window.setInterval(() => {
      if (industryVisibleRef.current && !document.hidden) {
        setIndustryIndex((prev) => {
          const pos = indices.indexOf(prev)
          const nextPos = pos >= 0 ? (pos + 1) % indices.length : 0
          return indices[nextPos]
        })
      }
    }, 3800)
    return () => window.clearInterval(id)
  }, [activeStream, industryPaused, safeIndustryIndex])

  /* Team carousel auto-play */
  useEffect(() => {
    const el = teamCarouselRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        teamSectionVisibleRef.current = entries[0]?.isIntersecting ?? false
      },
      { threshold: 0.35 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (teamPaused || teamDragging) return
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (mql.matches) return
    const id = window.setInterval(() => {
      if (teamSectionVisibleRef.current && !document.hidden) {
        setTeamIndex((prev) => (prev + 1) % TEAM_PHOTOS.length)
      }
    }, 4200)
    return () => window.clearInterval(id)
  }, [teamPaused, teamDragging, teamIndex])

  /* Reveal animations and back-to-top button (mirrors EcosystemVnf) */
  useEffect(() => {
    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("in")
        }),
      { threshold: 0.12 }
    )
    document
      .querySelectorAll(".retriv-page .reveal")
      .forEach((el) => reveal.observe(el))

    const handleScroll = () => {
      const shouldShow = window.scrollY > 400
      if (!shouldShow && showBackToTop) {
        setIsHiding(true)
        window.setTimeout(() => {
          setShowBackToTop(false)
          setIsHiding(false)
        }, 300)
      } else if (shouldShow && !showBackToTop) {
        setShowBackToTop(true)
        setIsHiding(false)
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      reveal.disconnect()
      window.removeEventListener("scroll", handleScroll)
    }
  }, [showBackToTop])

  const scrollToTop = () => {
    setIsHiding(true)
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }, 150)
  }

  const scrollToSection = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    e.preventDefault()
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const header = document.querySelector<HTMLElement>(".retriv-page header")
    const headerRect = header?.getBoundingClientRect()
    const isHeaderPinned =
      header &&
      getComputedStyle(header).position === "sticky" &&
      headerRect &&
      headerRect.top >= 0 &&
      headerRect.top < 2 &&
      window.scrollY > 10
    const offset = isHeaderPinned ? header.offsetHeight : 0
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset)
    window.scrollTo({ top, behavior: prefersReduced ? "auto" : "smooth" })
  }

  return (
    <div className="retriv-page">
      {/* ============ HEADER / NAV (EcosystemVnf structure + RetriV brand) ============ */}
      <header>
        <div className="header-main">
          <nav>
            <a href="#home" className="logo">
              <img
                src={`${ASSET_BASE}/logo-header.webp`}
                alt="RetriV™ – Retrieve the flow, renew the glow"
              />
            </a>
            <div className="langtoggle" aria-label="Language">
              <button
                type="button"
                className={lang === "vi" ? "active" : ""}
                aria-pressed={lang === "vi"}
                onClick={() => setLang("vi")}
              >
                VN
              </button>
              <button
                type="button"
                className={lang === "en" ? "active" : ""}
                aria-pressed={lang === "en"}
                onClick={() => setLang("en")}
              >
                EN
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* ============ HERO ============ */}
      <section id="home" className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="brand-id">{t.brandId}</div>
            <h1>
              <span>{t.headline1}</span>
              <span className="accent">{t.headline2}</span>
            </h1>
            <div className="lead">
              <p>{t.aboutText}</p>
            </div>
            <div className="hero-ctas">
              <a
                href="#applications"
                className="btn btn-accent"
                onClick={(e) => scrollToSection(e, "applications")}
              >
                {t.discover} ↓
              </a>
              <a
                href="#connect"
                className="btn btn-ghost"
                onClick={(e) => scrollToSection(e, "connect")}
              >
                {t.connect}
              </a>
            </div>
          </div>

          <div className="hero-media">
            <div className="hero-video reveal">
              <iframe
                key={`hero-vimeo-${lang}`}
                className="hero-video-embed"
                width={1920}
                height={1080}
                src={`https://player.vimeo.com/video/${HERO_VIMEO[lang]}?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=0&muted=1&lang=en&quality=720p&title=0&byline=0&portrait=0&logourl=`}
                title={t.videoTitle}
                allow="fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============ APPLICATIONS (Variant 1: Editorial Bento Visual Spotlight) ============ */}
      <section id="applications" className="section-apps">
        <div className="wrap">
          <div className="section-head reveal">
            <h2>{t.appTitle}</h2>
          </div>

          {/* Centered floating segmented stream switcher */}
          <div className="bento-stream-bar reveal" role="group" aria-label={t.streamHeading}>
            <button
              type="button"
              className={`bento-stream-btn bento-stream-btn--protein ${
                activeStream === "protein" ? "active" : ""
              }`}
              aria-pressed={activeStream === "protein"}
              onClick={() => selectStream("protein")}
            >
              <span className="bento-stream-icon" aria-hidden="true">
                <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="rtIconProt" x1="6" y1="4" x2="30" y2="33" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#67D4F6" />
                      <stop offset="55%" stopColor="#30A5D4" />
                      <stop offset="100%" stopColor="#0E6B9B" />
                    </linearGradient>
                  </defs>
                  <path d="M18 3.5C18 3.5 8 14.2 8 21.4C8 27.1 12.5 31.8 18 31.8C23.5 31.8 28 27.1 28 21.4C28 14.2 18 3.5 18 3.5Z" fill="url(#rtIconProt)" />
                  <path d="M13 18.5C12.3 21.8 13.4 25.4 16.2 27.2" stroke="#E0F7FF" strokeWidth="1.6" strokeLinecap="round" opacity=".65" />
                  <path d="M15 19.5L18.5 15.8L22 19.5L18.5 23.8Z" stroke="#FFFFFF" strokeWidth="1.4" strokeLinejoin="round" opacity=".9" />
                  <circle cx="18.5" cy="15.5" r="2.1" fill="#FFFFFF" />
                  <circle cx="14.6" cy="20" r="1.9" fill="#D9F6FF" />
                  <circle cx="22.4" cy="20" r="1.9" fill="#D9F6FF" />
                  <circle cx="18.5" cy="24.2" r="2.1" fill="#FFFFFF" />
                </svg>
              </span>
              <span className="bento-stream-name">{t.protein}</span>
              <span className="bento-stream-count">3</span>
            </button>

            <button
              type="button"
              className={`bento-stream-btn bento-stream-btn--mix ${
                activeStream === "mix" ? "active" : ""
              }`}
              aria-pressed={activeStream === "mix"}
              onClick={() => selectStream("mix")}
            >
              <span className="bento-stream-icon" aria-hidden="true">
                <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="rtIconMixA" x1="5" y1="6" x2="22" y2="24" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#65D3F5" />
                      <stop offset="100%" stopColor="#1D8CC0" />
                    </linearGradient>
                    <linearGradient id="rtIconMixB" x1="14" y1="12" x2="31" y2="30" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#94E06C" />
                      <stop offset="100%" stopColor="#3B9B32" />
                    </linearGradient>
                  </defs>
                  <path d="M17.8 5C11.2 5 6 10.3 6 17C6 21.8 8.8 25.9 12.9 27.8C11.2 24.4 11.4 20.1 13.9 16.9C16.2 13.9 20.1 12.8 23.6 13.8C22.4 8.7 20.4 5 17.8 5Z" fill="url(#rtIconMixA)" />
                  <path d="M18.2 31C24.8 31 30 25.7 30 19C30 14.2 27.2 10.1 23.1 8.2C24.8 11.6 24.6 15.9 22.1 19.1C19.8 22.1 15.9 23.2 12.4 22.2C13.6 27.3 15.6 31 18.2 31Z" fill="url(#rtIconMixB)" />
                  <circle cx="18" cy="18" r="3.4" fill="#FFFFFF" opacity=".95" />
                  <circle cx="18" cy="18" r="1.6" fill="#59B943" />
                </svg>
              </span>
              <span className="bento-stream-name">{t.mix}</span>
              <span className="bento-stream-count">2</span>
            </button>

            <button
              type="button"
              className={`bento-stream-btn bento-stream-btn--lipid ${
                activeStream === "lipid" ? "active" : ""
              }`}
              aria-pressed={activeStream === "lipid"}
              onClick={() => selectStream("lipid")}
            >
              <span className="bento-stream-icon" aria-hidden="true">
                <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="rtIconLipid" x1="8" y1="6" x2="26" y2="32" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FFE98A" />
                      <stop offset="48%" stopColor="#F2B830" />
                      <stop offset="100%" stopColor="#C47D0E" />
                    </linearGradient>
                    <radialGradient id="rtIconLipidOrb" cx="35%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#FFF8D2" />
                      <stop offset="55%" stopColor="#F6C23E" />
                      <stop offset="100%" stopColor="#C98312" />
                    </radialGradient>
                  </defs>
                  <path d="M15.8 5.2C15.8 5.2 7.2 14.8 7.2 21.6C7.2 26.8 11.1 31 15.8 31C20.5 31 24.4 26.8 24.4 21.6C24.4 14.8 15.8 5.2 15.8 5.2Z" fill="url(#rtIconLipid)" />
                  <path d="M11.6 19.2C11.1 22.2 12.2 25.5 14.8 27" stroke="#FFFBE6" strokeWidth="2" strokeLinecap="round" opacity=".85" />
                  <circle cx="26.8" cy="13.5" r="3.6" fill="url(#rtIconLipidOrb)" />
                  <circle cx="25.8" cy="12.3" r="1.1" fill="#FFFDF0" opacity=".85" />
                  <circle cx="28.6" cy="23.2" r="2.4" fill="url(#rtIconLipidOrb)" />
                </svg>
              </span>
              <span className="bento-stream-name">{t.lipid}</span>
              <span className="bento-stream-count">3</span>
            </button>
          </div>

          {/* Bento Visual Spotlight: Large Hero Frame + Visual Thumbnail Stack */}
          <div
            ref={industryPanelRef}
            className="bento-showcase reveal"
            data-stream={activeStream}
            onMouseEnter={() => setIndustryPaused(true)}
            onMouseLeave={() => setIndustryPaused(false)}
            onFocus={() => setIndustryPaused(true)}
            onBlur={() => setIndustryPaused(false)}
          >
            <div
              ref={industryFrameRef}
              className="bento-hero"
              role="tabpanel"
              onTouchStart={handleTouchStart}
              onTouchEnd={(e) =>
                handleTouchEnd(
                  e,
                  () => stepIndustry(-1),
                  () => stepIndustry(1)
                )
              }
            >
              <img
                src={currentIndustry.image}
                alt={currentIndustry.label[lang]}
              />
              <div className="bento-hero-foot">
                <strong>{currentIndustry.label[lang]}</strong>
              </div>
            </div>

            <div
              className="bento-thumbs"
              role="tablist"
              aria-label={t.industryHeading}
            >
              {visibleIndustryIndices.map((idx) => {
                const item = INDUSTRIES[idx]
                const isActive = idx === safeIndustryIndex
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`bento-thumb ${isActive ? "active" : ""}`}
                    onClick={() => setIndustryIndex(idx)}
                  >
                    <span className="bento-thumb-img">
                      <img src={item.image} alt="" />
                    </span>
                    <span className="bento-thumb-meta">
                      <strong>{item.label[lang]}</strong>
                    </span>
                    <span className="bento-thumb-arrow" aria-hidden="true">›</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============ VISION, TEAM & AWARDS ============ */}
      <section id="vision" className="section-vision">
        <div className="wrap two-col two-col--reverse">
          <div className="vision-copy reveal">
            <h2>{t.visionTitle}</h2>
            <p className="body-copy">{t.visionText}</p>
          </div>

          <div
            ref={teamCarouselRef}
            className="team-card reveal"
            data-dragging={teamDragging ? "true" : undefined}
            onMouseEnter={() => setTeamPaused(true)}
            onMouseLeave={() => setTeamPaused(false)}
            onFocus={() => setTeamPaused(true)}
            onBlur={() => setTeamPaused(false)}
            onPointerDown={handleTeamPointerDown}
            onPointerUp={handleTeamPointerEnd}
            onPointerCancel={handleTeamPointerEnd}
          >
            <img
              key={teamIndex}
              className="rt-fade-in"
              src={currentTeam.image}
              alt={currentTeam.title[lang]}
              draggable={false}
            />
          </div>
        </div>

        {/* Awards band */}
        <div className="wrap">
          <div id="awards" className="award-band reveal">
            <div className="award-grid">
              <article className="award-item">
                <div className="laurel">
                  <LaurelSvg gradId="rtGoldL0" />
                </div>
                <div className="award-copy">
                  <div className="cup">
                    <CupSvg gradId="rtGoldCup0" />
                  </div>
                  <strong>{t.prize0}</strong>
                  <h4>Net Zero Challenge 2025</h4>
                  <p className="award-scope">
                    <span className="award-scope-prefix">{t.scope0Prefix}</span>
                    <span className="award-scope-name">
                      <span className="award-scope-piece">{t.scope0A}</span>{" "}
                      <span className="award-scope-piece">{t.scope0B}</span>
                    </span>
                  </p>
                </div>
                <div className="laurel right">
                  <LaurelSvg gradId="rtGoldL1" />
                </div>
              </article>

              <article className="award-item">
                <div className="laurel">
                  <LaurelSvg gradId="rtGoldL2" />
                </div>
                <div className="award-copy">
                  <div className="cup">
                    <CupSvg gradId="rtGoldCup1" />
                  </div>
                  <strong>{t.prize1}</strong>
                  <h4>ClimateLaunchpad Vietnam 2026</h4>
                  <p className="award-scope">{t.scope1}</p>
                </div>
                <div className="laurel right">
                  <LaurelSvg gradId="rtGoldL3" />
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CONNECT ============ */}
      <section id="connect" className="section-connect">
        <div className="wrap reveal">
          <div className="connect-head">
            <h2>{t.connectTitle}</h2>
            <p className="connect-lead">{t.connectText}</p>
          </div>
          <div className="connect-opt2">
            <a
              className="opt2-tile"
              href="https://www.facebook.com/retrivvnf"
              target="_blank"
              rel="noopener noreferrer"
              style={{ borderColor: "#1877F2", color: "#1877F2" }}
            >
              <span className="opt2-icon" aria-hidden="true">
                <svg viewBox="0 0 48 48">
                  <path
                    fill="#1877F2"
                    d="M25.638,48 L2.649,48 C1.186,48 0,46.814 0,45.351 L0,2.649 C0,1.186 1.186,0 2.649,0 L45.351,0 C46.814,0 48,1.186 48,2.649 L48,45.351 C48,46.814 46.814,48 45.351,48 L33.119,48 L33.119,29.412 L39.359,29.412 L40.293,22.168 L33.119,22.168 L33.119,17.543 C33.119,15.445 33.702,14.016 36.709,14.016 L40.545,14.014 L40.545,7.535 C39.882,7.447 37.605,7.25 34.956,7.25 C29.425,7.25 25.638,10.626 25.638,16.825 L25.638,22.168 L19.383,22.168 L19.383,29.412 L25.638,29.412 L25.638,48 Z"
                  />
                </svg>
              </span>
              <strong>Facebook</strong>
              <small>RetriV™</small>
            </a>

            <a
              className="opt2-tile opt2-tile--web"
              href="https://www.retriv.vn/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ borderColor: "#30A5D4", color: "#30A5D4" }}
            >
              <span className="opt2-icon opt2-icon--web" aria-hidden="true">
                <svg fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" />
                  <ellipse cx="12" cy="12" rx="4" ry="9" />
                  <path d="M3 12H21M5 7H19M5 17H19" />
                </svg>
              </span>
              <span className="opt2-text">
                <strong>Website</strong>
                <small>www.retriv.vn</small>
              </span>
            </a>

            <a
              className="opt2-tile"
              href="https://www.linkedin.com/company/retriv/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ borderColor: "#0A66C2", color: "#0A66C2" }}
            >
              <span className="opt2-icon" aria-hidden="true">
                <svg viewBox="0 0 382 382">
                  <path
                    fill="#0A66C2"
                    d="M347.445,0H34.555C15.471,0,0,15.471,0,34.555v312.889C0,366.529,15.471,382,34.555,382h312.889 C366.529,382,382,366.529,382,347.444V34.555C382,15.471,366.529,0,347.445,0z M118.207,329.844c0,5.554-4.502,10.056-10.056,10.056 H65.345c-5.554,0-10.056-4.502-10.056-10.056V150.403c0-5.554,4.502-10.056,10.056-10.056h42.806 c5.554,0,10.056,4.502,10.056,10.056V329.844z M86.748,123.432c-22.459,0-40.666-18.207-40.666-40.666S64.289,42.1,86.748,42.1 s40.666,18.207,40.666,40.666S109.208,123.432,86.748,123.432z M341.91,330.654c0,5.106-4.14,9.246-9.246,9.246H286.73 c-5.106,0-9.246-4.14-9.246-9.246v-84.168c0-12.556,3.683-55.021-32.813-55.021c-28.309,0-34.051,29.066-35.204,42.11v97.079 c0,5.106-4.139,9.246-9.246,9.246h-44.426c-5.106,0-9.246-4.14-9.246-9.246V149.593c0-5.106,4.14-9.246,9.246-9.246h44.426 c5.106,0,9.246,4.14,9.246,9.246v15.655c10.497-15.753,26.097-27.912,59.312-27.912c73.552,0,73.131,68.716,73.131,106.472 L341.91,330.654Z"
                  />
                </svg>
              </span>
              <strong>LinkedIn</strong>
              <small>RetriV™</small>
            </a>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer>
        <div className="foot-main">
          <div className="wrap">
            <div className="foot-stack">
              <div className="foot-brand">
                <img
                  className="foot-logo"
                  src={`${ASSET_BASE}/logo-footer.png`}
                  alt="RetriV™ – A member of VNF"
                />
              </div>

              <div className="foot-details">
                <div className="foot-contact-block">
                  <h5>{t.footSalesTitle}:</h5>
                  <a className="foot-line" href="tel:+84909802863">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
                    </svg>
                    <span>
                      (+84) 909.802.863{" "}
                      <span className="foot-note">{t.footSalesNote}</span>
                    </span>
                  </a>
                  <a className="foot-line" href="mailto:retriv@vnfoods.vn">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
                    </svg>
                    <span>retriv@vnfoods.vn</span>
                  </a>
                </div>

                <div className="foot-contact-block">
                  <h5>{t.footHeadTitle}:</h5>
                  <div className="foot-line foot-line--static">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6Z" />
                      <path d="M9 4v14M15 6v14" />
                    </svg>
                    <span>{t.footAddress}</span>
                  </div>
                </div>

                <div className="foot-socials">
                  <a
                    href="https://www.facebook.com/retrivvnf"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.linkedin.com/company/retriv/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.retriv.vn/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Website"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <ellipse cx="12" cy="12" rx="4" ry="9" />
                      <path d="M3 12H21M5 7H19M5 17H19" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="foot-bottom-bar">
          <div className="wrap foot-bottom">
            <span>{t.footCopyright}</span>
            <a
              href="https://www.retriv.vn/"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.retriv.vn
            </a>
          </div>
        </div>
      </footer>

      {/* ============ BACK TO TOP BUTTON (Desktop only, matches EcosystemVnf) ============ */}
      {showBackToTop && (
        <button
          type="button"
          className={`back-to-top ${isHiding ? "hiding" : "show"}`}
          onClick={scrollToTop}
          aria-label="Back to top"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </button>
      )}

      <style>{RETRIV_CSS}</style>
    </div>
  )
}

const RETRIV_CSS = `
.retriv-page{
  --rt-blue:#30A5D4;
  --rt-blue-dark:#087DAD;
  --rt-navy:#244B80;
  --rt-navy-deep:#14375F;
  --rt-green:#59B943;
  --rt-green-accent:#C4F39D;
  --rt-green-btn:#A8E67A;
  --rt-green-ink:#16451E;
  --rt-light:#F1F9FC;
  --rt-white:#FFFFFF;
  --rt-border:#DBEAF0;
  --rt-text:#193D5B;
  --rt-text-soft:#4E6678;
  --rt-font: Calibri, Carlito, "Segoe UI", Tahoma, sans-serif;
  --rt-maxw: 1320px;
  --rt-gutter: 18px;
  --rt-shadow-sm: 0 4px 16px rgba(20,55,95,.08);
  --rt-shadow-md: 0 10px 30px rgba(20,55,95,.12);
  --rt-shadow-lg: 0 18px 46px rgba(20,55,95,.16);
  --rt-radius-card: 8px;
}
html{
  scroll-behavior: smooth;
}
.retriv-page *, .retriv-page *::before, .retriv-page *::after{box-sizing:border-box;}
.retriv-page *{margin:0; padding:0; min-width:0;}
.retriv-page{
  font-family: var(--rt-font);
  color:var(--rt-text);
  background:var(--rt-white);
  overflow-x:hidden;
  width:100%;
  max-width:100%;
  -webkit-font-smoothing:antialiased;
  font-size:17px;
  line-height:1.65;
}
.retriv-page a{color:inherit; text-decoration:none;}
.retriv-page img, .retriv-page svg{display:block; max-width:100%;}
.retriv-page button{font-family:inherit; cursor:pointer;}
.retriv-page :focus-visible{outline:2.5px solid var(--rt-blue); outline-offset:3px; border-radius:4px;}
.retriv-page .hero :focus-visible, .retriv-page footer :focus-visible{outline-color:var(--rt-white);}

.retriv-page .wrap{width:100%; max-width:var(--rt-maxw); margin:0 auto; padding:0 var(--rt-gutter);}
@media(min-width:720px){ .retriv-page{ --rt-gutter:24px; } }
@media(min-width:960px){ .retriv-page{ --rt-gutter:56px; } }
@media(min-width:1557px){ .retriv-page{ --rt-gutter:8px; } }

.retriv-page section{position:relative; width:100%; overflow:hidden;}

/* ===== TYPOGRAPHY & EYEBROW (EcosystemVnf style + RetriV colors) ===== */
.retriv-page .eyebrow{
  display:inline-block; font-weight:800; letter-spacing:.13em; font-size:12.5px;
  color:var(--rt-blue); text-transform:uppercase; margin-bottom:14px;
  border-bottom:2px solid var(--rt-blue); padding-bottom:6px;
}
@media(min-width:720px){ .retriv-page .eyebrow{letter-spacing:.16em; font-size:13.5px;} }

.retriv-page .brand-id{
  display:flex; align-items:center; gap:10px; font-size:clamp(14px,2.2vw,18px); font-weight:800;
  letter-spacing:.08em; color:var(--rt-white); text-transform:uppercase; margin-bottom:16px; opacity:.92;
}
.retriv-page .brand-id::before{
  content:''; width:8px; height:8px; border-radius:50%; background:var(--rt-green-accent); flex:0 0 auto;
}

.retriv-page h1, .retriv-page h2, .retriv-page h3{color:var(--rt-blue); font-weight:700; line-height:1.18;}
.retriv-page h4, .retriv-page h5{color:var(--rt-blue); font-weight:800; line-height:1.3;}
.retriv-page .section-head{max-width:760px; margin:0 auto 40px; text-align:center;}
.retriv-page .section-head h2{font-size:clamp(24px,4vw,42px); font-weight:700; text-wrap:balance;}
@media(min-width:720px){ .retriv-page .section-head{margin:0 auto 52px;} }
.retriv-page .body-copy{font-size:17px; line-height:1.8; color:var(--rt-text-soft); text-wrap:pretty;}
@media(min-width:720px){ .retriv-page .body-copy{font-size:18px;} }

/* ===== BUTTONS (Pill style matching EcosystemVnf) ===== */
.retriv-page .btn{
  display:inline-flex; align-items:center; justify-content:center; gap:10px; font-weight:700; font-size:15.5px;
  padding:14px 26px; border-radius:999px; cursor:pointer; border:2px solid transparent;
  transition:transform .22s ease, background .22s ease, color .22s ease, box-shadow .22s ease;
  white-space:normal; text-align:center; width:100%; min-height:48px;
}
@media(min-width:480px){ .retriv-page .btn{width:auto; white-space:nowrap;} }
.retriv-page .btn-primary{background:var(--rt-blue); color:var(--rt-white); box-shadow:var(--rt-shadow-sm);}
.retriv-page .btn-primary:hover{background:var(--rt-blue-dark); transform:translateY(-2px); box-shadow:var(--rt-shadow-md);}
.retriv-page .btn-accent{background:var(--rt-green-btn); color:var(--rt-green-ink); border-color:var(--rt-green-btn); box-shadow:var(--rt-shadow-sm);}
.retriv-page .btn-accent:hover{background:var(--rt-green-accent); border-color:var(--rt-green-accent); transform:translateY(-2px); box-shadow:var(--rt-shadow-md);}
.retriv-page .btn-ghost{border-color:rgba(255,255,255,.65); color:var(--rt-white); background:transparent;}
.retriv-page .btn-ghost:hover{background:rgba(255,255,255,.14); transform:translateY(-2px);}

/* ===== HEADER (Exact EcosystemVnf structure + RetriV palette & logo) ===== */
.retriv-page header{position:sticky; top:0; z-index:200; background:var(--rt-white);}
.retriv-page .header-main{
  background:var(--rt-white); border-bottom:1px solid var(--rt-border);
  box-shadow:0 2px 14px rgba(20,55,95,.06);
}
.retriv-page nav{
  max-width:var(--rt-maxw); margin:0 auto; padding:10px var(--rt-gutter);
  display:flex; align-items:center; justify-content:space-between; flex-wrap:nowrap; gap:12px;
}
.retriv-page .logo{display:flex; align-items:center; flex:0 0 auto; min-width:0;}
.retriv-page .logo img{height:44px; width:auto; display:block;}
@media(min-width:400px){ .retriv-page .logo img{height:50px;} }
@media(min-width:640px){ .retriv-page .logo img{height:56px;} }
@media(min-width:960px){ .retriv-page .logo img{height:64px;} }

.retriv-page .langtoggle{
  display:flex; align-items:center; background:var(--rt-white); border:1px solid var(--rt-border);
  border-radius:999px; padding:3px; flex:0 0 auto;
}
.retriv-page .langtoggle button{
  border:none; background:transparent; color:var(--rt-text-soft); font-weight:700; font-size:11px;
  padding:6px 10px; min-height:30px; border-radius:999px; cursor:pointer; transition:all .2s ease;
}
.retriv-page .langtoggle button.active{background:var(--rt-blue); color:var(--rt-white);}
@media(min-width:640px){
  .retriv-page nav{padding:12px var(--rt-gutter); gap:16px;}
  .retriv-page .langtoggle button{font-size:13px; padding:8px 14px; min-height:36px;}
}
@media(min-width:960px){
  .retriv-page nav{padding:14px var(--rt-gutter); gap:24px;}
}

/* ===== HERO ===== */
.retriv-page .hero{
  position:relative; overflow:hidden; padding:64px 0 56px;
  background-color:var(--rt-blue);
}
.retriv-page .hero::before{
  content:''; position:absolute; inset:0; z-index:0;
  background:url('${HERO_BG_URL}') center 58%/cover no-repeat;
}
.retriv-page .hero::after{
  content:''; position:absolute; inset:0; z-index:1;
  background:linear-gradient(125deg, rgba(22,74,120,.82) 0%, rgba(8,125,166,.80) 52%, rgba(48,165,212,.84) 100%);
}
.retriv-page .hero-grid{
  position:relative; z-index:2; display:flex; flex-direction:column; gap:36px;
}
.retriv-page .hero h1{
  color:var(--rt-white); font-size:clamp(26px,5.2vw,46px); font-weight:800;
  letter-spacing:-.02em; line-height:1.14; text-shadow:0 1px 4px rgba(20,55,95,.45);
}
.retriv-page .hero h1 span{display:block;}
.retriv-page .hero h1 .accent{
  color:var(--rt-green-accent); font-weight:800; margin-top:.18em;
  border-bottom:3px solid rgba(196,243,157,.55); width:fit-content; padding-bottom:4px;
}
.retriv-page .hero .lead{
  color:rgba(255,255,255,.95); font-size:17px; margin:22px 0 30px; max-width:540px;
  line-height:1.75; text-shadow:0 1px 3px rgba(20,55,95,.35);
}
.retriv-page .hero .desc-line{display:inline;}
@media(min-width:960px){
  .retriv-page .hero .desc-line{display:block;}
  .retriv-page .hero .desc-tail{white-space:nowrap;}
}
.retriv-page .hero-ctas{display:flex; flex-direction:column; gap:14px;}
@media(min-width:480px){ .retriv-page .hero-ctas{flex-direction:row; flex-wrap:wrap;} }

.retriv-page .hero-media{width:100%;}
.retriv-page .hero-video{
  position:relative; border-radius:var(--rt-radius-card); overflow:hidden; width:100%;
  background:#000;
  border:1px solid rgba(255,255,255,.25);
  display:flex; align-items:center; justify-content:center;
  box-shadow:0 20px 50px rgba(12,48,88,.28);
}
.retriv-page .hero-video .hero-video-embed{
  width:100%; height:auto; aspect-ratio:16/9; display:block; border:0; background:#000;
}

@media(min-width:640px){
  .retriv-page .hero{padding:84px 0 68px;}
  .retriv-page .hero .lead{font-size:18.5px;}
}
@media(min-width:960px){
  .retriv-page .hero{padding:96px 0 84px;}
  .retriv-page .hero-grid{display:grid; grid-template-columns:1.05fr .95fr; gap:44px; align-items:center;}
}

/* ===== REVEAL ANIMATION ===== */
.retriv-page .reveal{opacity:0; transform:translateY(24px); transition:opacity .7s ease, transform .7s ease;}
.retriv-page .reveal.in{opacity:1; transform:translateY(0);}
.retriv-page .rt-fade-in{animation:rt-fade .4s cubic-bezier(.2,.8,.2,1) both;}
@keyframes rt-fade{ from{opacity:.55; transform:translateY(6px);} to{opacity:1; transform:translateY(0);} }

/* ===== TWO-COLUMN SECTIONS (ABOUT & VISION) ===== */
.retriv-page .section-about{padding:68px 0; background:var(--rt-white);}
.retriv-page .section-about h2,
.retriv-page .section-vision h2{
  font-size:clamp(24px,3.6vw,40px); margin-bottom:18px; text-wrap:balance;
}
.retriv-page .two-col{display:grid; grid-template-columns:1fr; gap:32px; align-items:center;}
@media(min-width:900px){
  .retriv-page .section-about{padding:92px 0;}
  .retriv-page .two-col{grid-template-columns:1fr 1fr; gap:56px;}
  .retriv-page .two-col--reverse .vision-copy{order:2;}
  .retriv-page .two-col--reverse .team-card{order:1;}
}
.retriv-page .loop-card{
  background:var(--rt-white); border:1px solid var(--rt-border);
  border-radius:var(--rt-radius-card); padding:16px;
  box-shadow:var(--rt-shadow-sm);
}
.retriv-page .loop-card img{width:100%; height:auto; max-height:390px; object-fit:contain; margin:0 auto;}

/* ===== APPLICATIONS SECTION (Variant 1: Editorial Bento Visual Spotlight) ===== */
.retriv-page .section-apps{
  padding:56px 0; background:var(--rt-light);
  border-top:1px solid var(--rt-border); border-bottom:1px solid var(--rt-border);
}
@media(min-width:720px){
  .retriv-page .section-apps{padding:76px 0;}
  .retriv-page .section-apps .section-head{margin-bottom:32px;}
}

.retriv-page .bento-stream-bar{
  display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:8px;
  max-width:640px; margin:0 auto 28px; padding:6px;
  background:var(--rt-white); border:1.5px solid var(--rt-border);
  border-radius:999px; box-shadow:var(--rt-shadow-sm);
}
.retriv-page .bento-stream-btn{
  display:flex; align-items:center; justify-content:center; gap:8px;
  padding:8px 12px; border:none; border-radius:999px;
  background:transparent; color:var(--rt-text-soft);
  font-size:14px; font-weight:700; min-height:46px;
  transition:background .22s ease, color .22s ease, box-shadow .22s ease, transform .18s ease;
  --b-accent:#30A5D4; --b-tint:#E8F6FC; --b-ink:#087DAD;
}
.retriv-page .bento-stream-btn--mix{--b-accent:#59B943; --b-tint:#ECF8EA; --b-ink:#2E7D32;}
.retriv-page .bento-stream-btn--lipid{--b-accent:#DDA637; --b-tint:#FFF7DE; --b-ink:#9E7318;}
.retriv-page .bento-stream-btn:hover:not(.active){background:var(--b-tint); color:var(--b-ink);}
.retriv-page .bento-stream-btn.active{
  background:var(--b-accent); color:var(--rt-white);
  box-shadow:0 6px 16px rgba(20,55,95,.16);
}
.retriv-page .bento-stream-icon{
  width:28px; height:28px; flex:0 0 28px; border-radius:50%;
  background:var(--rt-white); display:flex; align-items:center; justify-content:center;
  box-shadow:0 2px 6px rgba(20,55,95,.1);
}
.retriv-page .bento-stream-icon svg{width:22px; height:22px;}
.retriv-page .bento-stream-count{
  display:none; font-size:11.5px; font-weight:800; padding:2px 7px; border-radius:999px;
  background:var(--b-tint); color:var(--b-ink);
}
.retriv-page .bento-stream-btn.active .bento-stream-count{
  background:rgba(255,255,255,.24); color:var(--rt-white);
}
@media(min-width:560px){
  .retriv-page .bento-stream-btn{font-size:15.5px; gap:10px; padding:9px 16px;}
  .retriv-page .bento-stream-count{display:inline-block;}
}
@media(max-width:440px){
  .retriv-page .bento-stream-bar{border-radius:14px; gap:6px; padding:5px;}
  .retriv-page .bento-stream-btn{flex-direction:column; gap:4px; padding:8px 4px; font-size:12.5px; border-radius:10px;}
}

.retriv-page .bento-showcase{
  display:grid; grid-template-columns:1fr; gap:18px;
  max-width:1120px; margin:0 auto;
  --sc-accent:#30A5D4; --sc-tint:#E9F7FC; --sc-ink:#087DAD;
}
.retriv-page .bento-showcase[data-stream="mix"]{--sc-accent:#59B943; --sc-tint:#EDF9ED; --sc-ink:#2E7D32;}
.retriv-page .bento-showcase[data-stream="lipid"]{--sc-accent:#DDA637; --sc-tint:#FFF8E1; --sc-ink:#9E7318;}

.retriv-page .bento-hero{
  position:relative; border-radius:var(--rt-radius-card); overflow:hidden;
  aspect-ratio:16/10; width:100%; background:#D5E8EF;
  box-shadow:var(--rt-shadow-lg); touch-action:pan-y;
}
.retriv-page .bento-hero img{width:100%; height:100%; object-fit:cover;}
.retriv-page .bento-hero::after{
  content:''; position:absolute; inset:0; pointer-events:none;
  background:linear-gradient(180deg, rgba(14,42,74,.12) 0%, rgba(14,42,74,0) 42%, rgba(12,37,66,.88) 100%);
}
.retriv-page .bento-tag{
  position:absolute; top:16px; left:16px; z-index:2;
  padding:6px 14px; border-radius:999px; font-size:12.5px; font-weight:800; letter-spacing:.02em;
  background:rgba(255,255,255,.94); color:var(--sc-ink);
  box-shadow:0 4px 12px rgba(12,37,66,.16);
}
.retriv-page .bento-hero-foot{
  position:absolute; left:22px; right:22px; bottom:20px; z-index:2;
  display:flex; align-items:flex-end; justify-content:space-between; gap:16px;
  color:var(--rt-white);
}
.retriv-page .bento-hero-eyebrow{
  display:block; font-size:11.5px; font-weight:700; letter-spacing:.1em;
  text-transform:uppercase; color:rgba(255,255,255,.78); margin-bottom:4px;
}
.retriv-page .bento-hero-foot strong{
  display:block; font-size:clamp(20px,2.8vw,30px); font-weight:800; line-height:1.18;
}
.retriv-page .bento-hero-index{
  font-size:13px; font-weight:800; letter-spacing:.06em; white-space:nowrap;
  padding:5px 11px; border-radius:999px;
  background:rgba(255,255,255,.16); backdrop-filter:blur(4px);
}

.retriv-page .bento-thumbs{
  display:grid; grid-template-columns:1fr; gap:12px;
}
.retriv-page .bento-thumb{
  display:flex; align-items:center; gap:14px;
  padding:10px 14px 10px 10px; border-radius:var(--rt-radius-card);
  background:var(--rt-white); border:1.5px solid var(--rt-border);
  text-align:left; box-shadow:var(--rt-shadow-sm);
  transition:transform .2s ease, border-color .2s ease, background .2s ease, box-shadow .2s ease;
}
.retriv-page .bento-thumb:hover{
  border-color:var(--sc-accent); transform:translateY(-2px); box-shadow:var(--rt-shadow-md);
}
.retriv-page .bento-thumb.active{
  background:var(--sc-tint); border-color:var(--sc-accent);
  box-shadow:inset 0 0 0 1px var(--sc-accent), var(--rt-shadow-md);
}
.retriv-page .bento-thumb-img{
  width:84px; height:60px; flex:0 0 84px; border-radius:6px; overflow:hidden; background:#D5E8EF;
}
.retriv-page .bento-thumb-img img{width:100%; height:100%; object-fit:cover; transition:transform .35s ease;}
.retriv-page .bento-thumb:hover .bento-thumb-img img,
.retriv-page .bento-thumb.active .bento-thumb-img img{transform:scale(1.06);}
.retriv-page .bento-thumb-meta{display:flex; flex-direction:column; gap:2px; flex:1; min-width:0;}
.retriv-page .bento-thumb-num{font-size:11.5px; font-weight:800; color:var(--sc-ink); opacity:.78;}
.retriv-page .bento-thumb-meta strong{
  font-size:15.5px; font-weight:700; color:var(--rt-navy); line-height:1.3;
}
.retriv-page .bento-thumb.active .bento-thumb-meta strong{color:var(--sc-ink);}
.retriv-page .bento-thumb-arrow{
  font-size:20px; font-weight:700; color:var(--rt-border);
  transition:transform .2s ease, color .2s ease;
}
.retriv-page .bento-thumb.active .bento-thumb-arrow,
.retriv-page .bento-thumb:hover .bento-thumb-arrow{color:var(--sc-ink); transform:translateX(3px);}

@media(min-width:600px) and (max-width:899.98px){
  .retriv-page .bento-thumbs{grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));}
}
@media(min-width:900px){
  .retriv-page .bento-showcase{
    grid-template-columns:1.65fr 1fr; gap:22px; align-items:stretch;
  }
  .retriv-page .bento-hero{aspect-ratio:auto; min-height:390px; max-height:420px;}
  .retriv-page .bento-thumbs{display:flex; flex-direction:column; justify-content:center; gap:14px;}
  .retriv-page .bento-thumb{padding:12px 16px 12px 12px;}
  .retriv-page .bento-thumb-img{width:96px; height:68px; flex-basis:96px;}
  .retriv-page .bento-thumb-meta strong{font-size:16px;}
}

/* ===== VISION, TEAM & AWARDS ===== */
.retriv-page .section-vision{
  padding:68px 0;
  background:linear-gradient(125deg, #EDF7FC 0%, #F2FAF4 100%);
}
@media(min-width:900px){ .retriv-page .section-vision{padding:92px 0;} }

.retriv-page .team-card{
  position:relative; border-radius:var(--rt-radius-card); overflow:hidden;
  aspect-ratio:1.65/1; background:#C9DCE6; box-shadow:var(--rt-shadow-md);
  touch-action:pan-y; user-select:none; -webkit-user-select:none;
  cursor:grab;
}
.retriv-page .team-card[data-dragging="true"]{cursor:grabbing;}
.retriv-page .team-card img{width:100%; height:100%; object-fit:cover; pointer-events:none;}

.retriv-page .award-band{
  margin-top:44px; border-top:1px solid #CEE4EC; padding-top:36px;
}
.retriv-page .award-grid{
  display:grid; grid-template-columns:1fr; gap:20px;
}
@media(min-width:720px){ .retriv-page .award-grid{grid-template-columns:1fr 1fr; gap:24px;} }
.retriv-page .award-item{
  position:relative; overflow:visible; cursor:default;
  display:flex; align-items:center; justify-content:center; text-align:center;
  gap:8px; padding:22px 14px;
  background:transparent; border:none; box-shadow:none;
  transition:transform .35s cubic-bezier(.22,1,.36,1);
}
.retriv-page .award-item::before{
  content:''; position:absolute; inset:-14px; z-index:0; pointer-events:none;
  border-radius:50%;
  background:radial-gradient(ellipse at 50% 48%, rgba(255,233,138,.48) 0%, rgba(246,209,101,.18) 38%, rgba(246,209,101,0) 70%);
  opacity:0; transform:scale(.72);
  transition:opacity .4s ease, transform .45s cubic-bezier(.22,1,.36,1);
}
.retriv-page .award-item > *{position:relative; z-index:1;}
.retriv-page .award-item:hover{
  transform:translateY(-4px);
}
.retriv-page .award-item:hover::before{
  opacity:1; transform:scale(1.12);
}
.retriv-page .laurel{
  width:56px; flex:0 0 56px;
  filter:drop-shadow(0 4px 10px rgba(212,151,34,.32));
  transition:transform .42s cubic-bezier(.22,1,.36,1), filter .35s ease;
}
@media(min-width:640px){ .retriv-page .laurel{width:72px; flex-basis:72px;} }
.retriv-page .laurel.right{transform:scaleX(-1);}
.retriv-page .award-item:hover .laurel:not(.right){
  transform:translateX(-6px) rotate(-4deg) scale(1.09);
  filter:drop-shadow(0 0 14px rgba(246,209,101,.8)) brightness(1.12);
}
.retriv-page .award-item:hover .laurel.right{
  transform:scaleX(-1) translateX(-6px) rotate(-4deg) scale(1.09);
  filter:drop-shadow(0 0 14px rgba(246,209,101,.8)) brightness(1.12);
}
.retriv-page .laurel svg{width:100%; height:auto; overflow:visible;}
.retriv-page .award-copy{
  flex:0 1 260px; padding:0 4px;
  transition:transform .38s cubic-bezier(.22,1,.36,1);
}
.retriv-page .award-item:hover .award-copy{transform:scale(1.04);}
.retriv-page .award-copy .cup{
  display:flex; justify-content:center; margin-bottom:2px;
  filter:drop-shadow(0 4px 10px rgba(212,151,34,.34));
  transition:transform .4s cubic-bezier(.22,1,.36,1), filter .35s ease;
}
.retriv-page .award-item:hover .award-copy .cup{
  transform:translateY(-4px) scale(1.12);
  filter:drop-shadow(0 0 16px rgba(252,216,96,.95)) brightness(1.14);
}
.retriv-page .award-copy .cup svg{width:52px; height:52px;}
.retriv-page .award-copy strong{
  display:inline-block; font-size:25px; line-height:1.16; font-weight:800;
  letter-spacing:.01em;
  background:linear-gradient(110deg, #8F5B0D 0%, #D99B20 24%, #FFF1A6 46%, #C7891A 68%, #8A560B 100%);
  background-size:220% auto;
  -webkit-background-clip:text; background-clip:text;
  color:transparent;
  animation:rt-gold-shimmer 4.2s linear infinite;
}
.retriv-page .award-item:hover .award-copy strong{
  animation-duration:1.8s;
  filter:drop-shadow(0 0 12px rgba(252,216,96,.65));
}
.retriv-page .award-copy h4{
  font-size:17.5px; margin:5px 0 4px; color:var(--rt-blue); font-weight:800;
}
.retriv-page .award-scope{font-size:13px; line-height:1.45; color:var(--rt-text-soft);}
.retriv-page .award-scope-prefix,
.retriv-page .award-scope-name{display:block;}
.retriv-page .award-scope-piece{white-space:nowrap;}
.retriv-page .rt-sparkle{transform-box:fill-box; transform-origin:center; animation:rt-twinkle 2.6s ease-in-out infinite;}
.retriv-page .rt-sparkle--2{animation-delay:.9s;}
.retriv-page .rt-sparkle--3{animation-delay:1.7s;}
.retriv-page .award-item:hover .rt-sparkle{animation-duration:1.2s;}
@keyframes rt-gold-shimmer{
  0%{background-position:200% center;}
  100%{background-position:-20% center;}
}
@keyframes rt-twinkle{
  0%, 100%{opacity:.35; transform:scale(.75);}
  50%{opacity:1; transform:scale(1.18);}
}

/* ===== CONNECT SECTION ===== */
.retriv-page .section-connect{padding:68px 0; background:var(--rt-white); text-align:center;}
@media(min-width:720px){ .retriv-page .section-connect{padding:88px 0;} }
.retriv-page .section-connect h2{font-size:clamp(24px,3.8vw,40px); margin-bottom:12px;}
.retriv-page .connect-lead{font-size:17.5px; color:var(--rt-text-soft); margin-bottom:32px;}
.retriv-page .connect-head{max-width:680px; margin:0 auto;}

.retriv-page .connect-opt2{
  display:grid; grid-template-columns:repeat(2, 1fr); gap:12px;
  max-width:460px; margin:0 auto;
}
.retriv-page .opt2-tile{
  display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px;
  height:132px; padding:16px 10px;
  border:2px solid; border-radius:14px; background:var(--rt-white);
  box-shadow:var(--rt-shadow-sm);
  transition:transform .22s ease, box-shadow .22s ease;
}
.retriv-page .opt2-tile--web{
  order:-1; grid-column:1 / -1; height:104px;
  flex-direction:row; gap:14px; padding:14px 20px; text-align:left;
}
.retriv-page .opt2-icon{width:44px; height:44px; flex:0 0 44px; display:flex; align-items:center; justify-content:center;}
.retriv-page .opt2-icon svg{width:100%; height:100%;}
.retriv-page .opt2-icon--web{
  border-radius:10px; background:var(--rt-light); color:var(--rt-blue); padding:8px;
}
.retriv-page .opt2-tile strong{display:block; font-size:15px; font-weight:800; line-height:1.2;}
.retriv-page .opt2-tile small{display:block; font-size:12.5px; color:var(--rt-text-soft); margin-top:2px;}

@media(min-width:560px){
  .retriv-page .connect-opt2{grid-template-columns:repeat(3, 1fr); gap:16px; max-width:660px;}
  .retriv-page .opt2-tile{height:152px; padding:18px 12px;}
  .retriv-page .opt2-tile--web{
    order:0; grid-column:auto; height:152px;
    flex-direction:column; gap:8px; text-align:center;
  }
  .retriv-page .opt2-icon{width:48px; height:48px; flex-basis:48px;}
  .retriv-page .opt2-tile strong{font-size:15.5px;}
}
@media(min-width:760px){
  .retriv-page .connect-opt2{gap:22px; max-width:680px;}
  .retriv-page .opt2-tile,
  .retriv-page .opt2-tile--web{height:164px;}
  .retriv-page .opt2-tile:hover{
    animation:rt-node-pop .5s cubic-bezier(.34,1.56,.64,1) forwards;
    box-shadow:var(--rt-shadow-md);
  }
}
@keyframes rt-node-pop{
  0%{transform:scale(1) translateY(0);}
  45%{transform:scale(1.1) translateY(-7px);}
  70%{transform:scale(.97) translateY(-2px);}
  100%{transform:scale(1.04) translateY(-4px);}
}

/* ===== FOOTER (Left-stacked corporate layout + tall world-map background) ===== */
.retriv-page footer{
  background:#0f3456 url('${FOOTER_BG_URL}') center/cover no-repeat;
  color:rgba(255,255,255,.84); position:relative; overflow:hidden;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans", Arial, sans-serif;
}
.retriv-page .foot-main{
  position:relative; z-index:1;
  padding:52px 0 64px;
}
.retriv-page .foot-stack{
  display:flex; flex-direction:column; align-items:flex-start; text-align:left;
  gap:28px; max-width:560px;
}
.retriv-page .foot-brand{display:flex; flex-direction:column; align-items:flex-start;}
.retriv-page .foot-logo{width:146px; height:auto; display:block;}
.retriv-page .foot-details{
  display:flex; flex-direction:column; align-items:flex-start; gap:20px; width:100%;
}
.retriv-page .foot-contact-block{
  display:flex; flex-direction:column; gap:7px; text-align:left;
}
.retriv-page .foot-contact-block h5{
  color:var(--rt-white); font-size:15.5px; letter-spacing:.02em; margin-bottom:2px;
  font-weight:700; text-transform:none;
}
.retriv-page .foot-line{
  display:inline-flex; align-items:flex-start; gap:10px;
  font-size:15px; line-height:1.6; color:rgba(255,255,255,.88);
  transition:color .2s ease;
}
.retriv-page a.foot-line:hover{color:#BCE9FF;}
.retriv-page .foot-line svg{
  width:17px; height:17px; flex:0 0 17px; margin-top:4px; opacity:.9;
}
.retriv-page .foot-note{color:rgba(255,255,255,.76); font-weight:400;}
.retriv-page .foot-socials{
  display:flex; align-items:center; gap:20px; margin-top:4px;
}
.retriv-page .foot-socials a{
  display:inline-flex; align-items:center; justify-content:center;
  color:rgba(255,255,255,.92); transition:color .2s ease, transform .2s ease;
}
.retriv-page .foot-socials a:hover{color:#BCE9FF; transform:translateY(-2px);}
.retriv-page .foot-socials svg{width:19px; height:19px;}

.retriv-page .foot-bottom-bar{
  position:relative; z-index:1;
  background:rgba(8,25,48,.36);
  border-top:1px solid rgba(255,255,255,.08);
  padding:18px 0;
}
.retriv-page .foot-bottom{
  display:flex; flex-direction:column; gap:8px;
  font-size:14px; color:rgba(255,255,255,.55); text-align:left;
}
.retriv-page .foot-bottom a{color:rgba(188,233,255,.78); font-weight:600;}
.retriv-page .foot-bottom a:hover{color:var(--rt-white); text-decoration:underline;}

@media(min-width:640px){
  .retriv-page .foot-main{padding:72px 0 96px; min-height:430px;}
  .retriv-page .foot-logo{width:170px;}
  .retriv-page .foot-stack{gap:34px;}
  .retriv-page .foot-contact-block h5{font-size:16px;}
  .retriv-page .foot-line{font-size:15.5px;}
  .retriv-page .foot-bottom{flex-direction:row; justify-content:space-between; align-items:center; font-size:14.5px;}
}

/* ===== BACK TO TOP BUTTON (Desktop only, RetriV logo blue) ===== */
.retriv-page .back-to-top{
  position:fixed; bottom:32px; right:32px; z-index:100;
  width:56px; height:56px; border-radius:50%;
  background:var(--rt-blue); color:var(--rt-white);
  border:none; box-shadow:var(--rt-shadow-lg);
  display:none; align-items:center; justify-content:center;
  transition:opacity .3s ease, transform .3s ease, background .3s ease, box-shadow .3s ease;
  opacity:0; pointer-events:none;
}
.retriv-page .back-to-top.show{
  opacity:1; pointer-events:auto; animation:rt-fade-in-up .3s ease;
}
.retriv-page .back-to-top.hiding{
  animation:rt-fade-out-down .3s ease forwards;
}
.retriv-page .back-to-top:hover{
  background:var(--rt-blue-dark); transform:translateY(-4px);
  box-shadow:0 12px 28px rgba(48,165,212,.38);
}
.retriv-page .back-to-top svg{width:24px; height:24px;}
@keyframes rt-fade-in-up{ from{opacity:0; transform:translateY(20px);} to{opacity:1; transform:translateY(0);} }
@keyframes rt-fade-out-down{ from{opacity:1; transform:translateY(0);} to{opacity:0; transform:translateY(20px);} }
@media(min-width:1200px){ .retriv-page .back-to-top{display:flex;} }

@media (prefers-reduced-motion: reduce){
  .retriv-page .reveal{opacity:1; transform:none; transition:none;}
  .retriv-page .rt-fade-in, .retriv-page .back-to-top, .retriv-page .award-copy strong, .retriv-page .rt-sparkle{animation:none;}
}
`
