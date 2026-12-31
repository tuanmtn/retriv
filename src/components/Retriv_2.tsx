import { useEffect, useRef, useState } from "react"
import type { MouseEvent, PointerEvent } from "react"
import Player from "@vimeo/player"

function formatVideoTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00"
  const s = Math.floor(seconds)
  const mins = Math.floor(s / 60)
  const secs = s % 60
  return `${mins}:${secs.toString().padStart(2, "0")}`
}

/* ── Media ──────────────────────────────────────────────────────────────── */
const ASSET_BASE = "/retriv"
const HERO_BG_URL = `${ASSET_BASE}/hero-bg.webp`
const FOOTER_BG_URL = "/ecosystem-vnf/img/bg-footer.jpg"

type Lang = "vi" | "en"
type SubLang = "org" | "thai" | "zh" | "kr" | "ja" | "fr"
type StreamId = "protein" | "mix" | "lipid"

/* Hero intro videos hosted on Vimeo (iframe embed). Keyed by `${lang}_${subLang}`. */
const HERO_VIMEO: Record<`${Lang}_${SubLang}`, string> = {
  vi_org: "1257722814",
  vi_thai: "1257894601",
  vi_zh: "1257894796",
  vi_kr: "1257894602",
  vi_ja: "1257894604",
  vi_fr: "1257894668",

  en_org: "1257894603",
  en_thai: "1257894601",
  en_zh: "1257894796",
  en_kr: "1257894602",
  en_ja: "1257894604",
  en_fr: "1257894668",
}

const SUB_LANGS: ReadonlyArray<{ id: SubLang; label: Record<Lang, string> }> = [
  { id: "org", label: { vi: "Việt", en: "English" } },
  { id: "thai", label: { vi: "Thái", en: "Thai" } },
  { id: "zh", label: { vi: "Trung", en: "Chinese" } },
  { id: "kr", label: { vi: "Hàn", en: "Korean" } },
  { id: "ja", label: { vi: "Nhật", en: "Japanese" } },
  { id: "fr", label: { vi: "Pháp", en: "French" } },
]

/* ── Static copy ─────────────────────────────────────────────────────────── */
const T = {
  vi: {
    brandId: "RetriV™ · Một thành viên của VNF",
    navAbout: "Giới thiệu",
    navApp: "Ứng dụng",
    navVision: "Định hướng",
    navConnect: "Kết nối",
    headline1: "THU HỒI DINH DƯỠNG",
    headline2: "HỒI SINH GIÁ TRỊ",
    descMain: "Thu hồi dinh dưỡng từ nước thải sản xuất,",
    descTail: "hướng đến kinh tế tuần hoàn.",
    discover: "Khám phá RetriV™",
    videoLangLabel: "Chọn ngôn ngữ video",
    connect: "Liên hệ hợp tác",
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
    appTitle: "Các ngành ứng dụng tiềm năng",
    appLead:
      "RetriV™ hướng đến các dòng thải giàu dinh dưỡng từ nhiều ngành sản xuất và chế biến.",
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
    scope1: "Chung kết quốc gia\nViệt Nam",
    connectEyebrow: "KÊNH THÔNG TIN CHÍNH THỨC",
    connectTitle: "Kết nối & theo dõi RetriV™ tại\u00A0đây",
    connectText: "",
    website: "Khám phá website RetriV™",
    followEyebrow: "Kết nối cùng RetriV™",
    followText:
      "Theo dõi các kênh của RetriV™ [br-m]để không bỏ lỡ những câu chuyện,[br-m] [br-d]giải pháp và sáng kiến mới nhất [br-m]về thu hồi dinh dưỡng.",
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
    brandId: "RetriV™ · A member of VNF",
    navAbout: "About",
    navApp: "Applications",
    navVision: "Vision",
    navConnect: "Connect",
    headline1: "RETRIEVE THE FLOW",
    headline2: "RENEW THE GLOW",
    descMain: "Recovering nutrients from industrial wastewater",
    descTail: "for a circular economy.",
    discover: "Discover RetriV™",
    videoLangLabel: "Select video language",
    connect: "Get in touch",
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
    appTitle: "Potential application industries",
    appLead:
      "RetriV™ targets nutrient-rich wastewater from various manufacturing and processing industries.",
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
    connectTitle: "Connect & follow RetriV™ here",
    connectText: "",
    website: "Explore RetriV's website",
    followEyebrow: "Stay connected with RetriV™",
    followText:
      "Follow RetriV™ channels [br-m]to stay updated on our latest stories,[br-m] [br-d]solutions, and initiatives [br-m]in nutrient recovery.",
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
  sector: Record<Lang, string>
  image: string
  label: Record<Lang, string>
}> = [
  {
    key: "seafood",
    group: "protein",
    sector: { vi: "Thủy sản", en: "Seafood" },
    image: `${ASSET_BASE}/applications-v2/1a-seafood.jpg`,
    label: { vi: "Thủy sản", en: "Seafood" },
  },
  {
    key: "seafood-processing",
    group: "protein",
    sector: { vi: "Thủy sản", en: "Seafood" },
    image: `${ASSET_BASE}/applications-v2/1b-seafood-processing.jpg`,
    label: {
      vi: "Chế biến\nthủy\u00A0sản",
      en: "Seafood\nprocessing",
    },
  },
  {
    key: "seafood-byproducts",
    group: "protein",
    sector: { vi: "Thủy sản", en: "Seafood" },
    image: `${ASSET_BASE}/applications-v2/1c-seafood-byproducts.jpg?v=2`,
    label: {
      vi: "Phụ phẩm\nthủy\u00A0sản",
      en: "Seafood\nby-products",
    },
  },
  {
    key: "slaughterhouse",
    group: "mix",
    sector: { vi: "Thịt", en: "Meat" },
    image: `${ASSET_BASE}/applications-v2/2a-slaughterhouse.jpg`,
    label: {
      vi: "Giết mổ\nđộng\u00A0vật",
      en: "Slaughter house",
    },
  },
  {
    key: "food-processing",
    group: "mix",
    sector: { vi: "Thịt", en: "Meat" },
    image: `${ASSET_BASE}/applications-v2/2b-food-processing.jpg`,
    label: {
      vi: "Chế biến\nthực\u00A0phẩm",
      en: "Food\nprocessing",
    },
  },
  {
    key: "animal-byproducts",
    group: "mix",
    sector: { vi: "Thịt", en: "Meat" },
    image: `${ASSET_BASE}/applications-v2/2c-animal-byproducts.jpg?v=2`,
    label: {
      vi: "Phụ phẩm\nđộng\u00A0vật",
      en: "Animal\nby-products",
    },
  },
  {
    key: "wet-petfood",
    group: "protein",
    sector: { vi: "Thức ăn thú cưng", en: "Pet Food" },
    image: `${ASSET_BASE}/applications-v2/3a-wet-petfood.jpg?v=2`,
    label: { vi: "Thức ăn ướt", en: "Wet food" },
  },
  {
    key: "fresh-petfood",
    group: "protein",
    sector: { vi: "Thức ăn thú cưng", en: "Pet Food" },
    image: `${ASSET_BASE}/applications-v2/3b-fresh-petfood.jpg?v=2`,
    label: { vi: "Thức ăn tươi", en: "Fresh food" },
  },
  {
    key: "raw-petfood",
    group: "protein",
    sector: { vi: "Thức ăn thú cưng", en: "Pet Food" },
    image: `${ASSET_BASE}/applications-v2/3c-raw-petfood.jpg`,
    label: { vi: "Thức ăn raw", en: "Raw food" },
  },
  {
    key: "seed-oil",
    group: "lipid",
    sector: { vi: "Dầu thực vật", en: "Vegetable Oil" },
    image: `${ASSET_BASE}/applications-v2/4a-seed-oil.jpg`,
    label: { vi: "Dầu hạt", en: "Seed oil" },
  },
  {
    key: "coconut-oil",
    group: "lipid",
    sector: { vi: "Dầu thực vật", en: "Vegetable Oil" },
    image: `${ASSET_BASE}/applications-v2/4b-coconut-oil.jpg`,
    label: { vi: "Dầu dừa", en: "Coconut oil" },
  },
  {
    key: "palm-oil",
    group: "lipid",
    sector: { vi: "Dầu thực vật", en: "Vegetable Oil" },
    image: `${ASSET_BASE}/applications-v2/4c-palm-oil.jpg`,
    label: { vi: "Dầu cọ", en: "Palm oil" },
  },
  {
    key: "milk",
    group: "mix",
    sector: { vi: "Sữa", en: "Dairy" },
    image: `${ASSET_BASE}/applications-v2/5a-milk.jpg`,
    label: { vi: "Sữa", en: "Milk" },
  },
  {
    key: "cheese",
    group: "mix",
    sector: { vi: "Sữa", en: "Dairy" },
    image: `${ASSET_BASE}/applications-v2/5b-cheese.jpg`,
    label: { vi: "Phô mai", en: "Cheese" },
  },
  {
    key: "butter",
    group: "mix",
    sector: { vi: "Sữa", en: "Dairy" },
    image: `${ASSET_BASE}/applications-v2/5c-butter.jpg`,
    label: { vi: "Bơ", en: "Butter" },
  },
  {
    key: "chocolate",
    group: "lipid",
    sector: { vi: "Bánh kẹo", en: "Confectionery" },
    image: `${ASSET_BASE}/applications-v2/6a-chocolate.jpg`,
    label: { vi: "Chocolate", en: "Chocolate" },
  },
  {
    key: "biscuit",
    group: "lipid",
    sector: { vi: "Bánh kẹo", en: "Confectionery" },
    image: `${ASSET_BASE}/applications-v2/6b-biscuit.jpg`,
    label: { vi: "Bánh quy", en: "Biscuits" },
  },
]

const TEAM_PHOTOS: ReadonlyArray<{
  image: string
  title: Record<Lang, string>
}> = Array.from({ length: 11 }, (_, idx) => ({
  image: `${ASSET_BASE}/circular-vision/${idx + 1}.jpg?v=2`,
  title: {
    vi: `Đội ngũ RetriV™ ${idx + 1}`,
    en: `RetriV™ team ${idx + 1}`,
  },
}))

const INDUSTRY_COUNT = INDUSTRIES.length
const INDUSTRY_RING = [...INDUSTRIES, ...INDUSTRIES, ...INDUSTRIES]

/* Thin tapered gold ornament line with central diamond (above & below award text) */
function AwardDividerSvg() {
  return (
    <svg
      className="award-divider"
      viewBox="0 0 260 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M4 6.5H116L121 8L116 9.5H4L110 8Z" fill="#D5A645" opacity=".72" />
      <path d="M256 6.5H144L139 8L144 9.5H256L150 8Z" fill="#D5A645" opacity=".72" />
      <path d="M40 8H116M144 8H220" stroke="#C89328" strokeWidth="1" opacity=".8" />
      <path d="M130 1.5L136.5 8L130 14.5L123.5 8Z" fill="#D9A63A" />
      <path d="M130 4.2L133.8 8L130 11.8L126.2 8Z" fill="#FBE393" opacity=".65" />
    </svg>
  )
}

/* ── Page Component ──────────────────────────────────────────────────────── */
export default function Retriv_2() {
  const [lang, setLang] = useState<Lang>("vi")
  const [subLang, setSubLang] = useState<SubLang>("org")
  const [selectedSectorIdx, setSelectedSectorIdx] = useState(0)
  const [sectorSlideStart, setSectorSlideStart] = useState(0)
  const [sectorSlideDir, setSectorSlideDir] = useState<"next" | "prev">("next")
  const [zoomedCardIdx, setZoomedCardIdx] = useState<number | null>(null)
  const [industryIndex, setIndustryIndex] = useState(INDUSTRY_COUNT)
  const [visibleStart, setVisibleStart] = useState(INDUSTRY_COUNT)
  const [visibleCount, setVisibleCount] = useState(3)
  const [ringNoTransition, setRingNoTransition] = useState(false)
  const [industryPaused, setIndustryPaused] = useState(false)
  const [industryHoveredIdx, setIndustryHoveredIdx] = useState<number | null>(null)
  const [teamIndex, setTeamIndex] = useState(0)
  const [prevTeamIndex, setPrevTeamIndex] = useState<number | null>(null)
  const [teamAnimKey, setTeamAnimKey] = useState(0)
  const [teamDirection, setTeamDirection] = useState<"next" | "prev">("next")
  const [teamPaused, setTeamPaused] = useState(false)
  const [teamDragging, setTeamDragging] = useState(false)
  const [videoLoading, setVideoLoading] = useState(true)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [volume, setVolume] = useState(1)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [controlsVisible, setControlsVisible] = useState(true)
  const [isScrubbing, setIsScrubbing] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [isHiding, setIsHiding] = useState(false)

  const heroVideoRef = useRef<HTMLDivElement>(null)
  const heroIframeRef = useRef<HTMLIFrameElement>(null)
  const vimeoPlayerRef = useRef<Player | null>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const lastVolumeRef = useRef(1)
  const controlsTimerRef = useRef<number | null>(null)
  const hoverIntentTimerRef = useRef<number | null>(null)
  const isScrubbingRef = useRef(false)
  const videoLoadTimerRef = useRef<number | null>(null)
  const industryPanelRef = useRef<HTMLDivElement>(null)
  const hrRailRef = useRef<HTMLElement>(null)
  const industryVisibleRef = useRef(true)
  const lastIndustryActionRef = useRef(Date.now())
  const teamSectionVisibleRef = useRef(true)
  const teamCarouselRef = useRef<HTMLDivElement>(null)
  const teamDragStartRef = useRef<{ x: number; y: number; pointerId: number } | null>(null)

  const t = T[lang]
  const currentVimeoId = HERO_VIMEO[`${lang}_${subLang}`]
  const activeIndustryDot =
    ((industryIndex % INDUSTRY_COUNT) + INDUSTRY_COUNT) % INDUSTRY_COUNT
  const watermarkRingIdx =
    industryHoveredIdx !== null && industryHoveredIdx >= 0 && industryHoveredIdx < INDUSTRY_RING.length
      ? industryHoveredIdx
      : ((visibleStart % INDUSTRY_RING.length) + INDUSTRY_RING.length) % INDUSTRY_RING.length
  const activeSectorLabel = INDUSTRY_RING[watermarkRingIdx]?.sector[lang] ?? ""
  const OPT3_SECTORS: ReadonlyArray<Record<Lang, string>> = [
    { vi: "Thủy sản", en: "Seafood" },
    { vi: "Thịt", en: "Meat" },
    { vi: "Thức ăn thú cưng", en: "Pet Food" },
    { vi: "Dầu thực vật", en: "Vegetable Oil" },
    { vi: "Sữa", en: "Dairy" },
    { vi: "Bánh kẹo", en: "Confectionery" },
  ]
  const activeSectorIdx = selectedSectorIdx
  const activeSectorEn = OPT3_SECTORS[selectedSectorIdx]?.en ?? OPT3_SECTORS[0].en
  const activeSectorItems = INDUSTRIES.filter((i) => i.sector.en === activeSectorEn)
  const sectorMaxStart = Math.max(0, activeSectorItems.length - visibleCount)
  const safeSectorStart = Math.min(sectorSlideStart, sectorMaxStart)
  const dialStepDeg = 360 / OPT3_SECTORS.length
  const dialCumIdxRef = useRef(0)
  const lastSectorIdxRef = useRef(0)
  const prevSec = lastSectorIdxRef.current
  if (activeSectorIdx !== prevSec) {
    let step = activeSectorIdx - prevSec
    const half = OPT3_SECTORS.length / 2
    if (step < -half) step += OPT3_SECTORS.length
    else if (step > half) step -= OPT3_SECTORS.length
    dialCumIdxRef.current += step
    lastSectorIdxRef.current = activeSectorIdx
  }
  const dialAngle = -dialCumIdxRef.current * dialStepDeg
  const jumpToSector = (sectorEn: string) => {
    const nextIdx = OPT3_SECTORS.findIndex((s) => s.en === sectorEn)
    if (nextIdx < 0) return
    if (nextIdx !== selectedSectorIdx) {
      setSectorSlideDir(nextIdx > selectedSectorIdx ? "next" : "prev")
      setSelectedSectorIdx(nextIdx)
    }
    setSectorSlideStart(0)
    setZoomedCardIdx(null)
  }
  const stepSectorNav = (delta: number) => {
    setZoomedCardIdx(null)
    if (visibleCount < activeSectorItems.length) {
      const nextStart = safeSectorStart + delta
      if (nextStart >= 0 && nextStart <= sectorMaxStart) {
        setSectorSlideStart(nextStart)
        return
      }
    }
    const nextSectorIdx =
      (selectedSectorIdx + delta + OPT3_SECTORS.length) % OPT3_SECTORS.length
    setSectorSlideDir(delta > 0 ? "next" : "prev")
    setSelectedSectorIdx(nextSectorIdx)
    if (delta < 0) {
      const prevItems = INDUSTRIES.filter(
        (i) => i.sector.en === OPT3_SECTORS[nextSectorIdx].en
      )
      setSectorSlideStart(Math.max(0, prevItems.length - visibleCount))
    } else {
      setSectorSlideStart(0)
    }
  }

  /* Keep active sector tab centered inside horizontal scroll rail on mobile (mirrors EcosystemVnf) */
  useEffect(() => {
    const rail = hrRailRef.current
    if (!rail || rail.scrollWidth <= rail.clientWidth) return
    const activeBtn = rail.querySelector<HTMLButtonElement>(".hr-rail-item.is-active")
    if (!activeBtn) return
    const targetLeft =
      activeBtn.offsetLeft - (rail.clientWidth - activeBtn.offsetWidth) / 2
    rail.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" })
  }, [activeSectorIdx, lang])

  useEffect(() => {
    setVideoLoading(true)
    setIsPlaying(false)
    setCurrentTime(0)
    setDuration(0)
    setControlsVisible(true)
    if (videoLoadTimerRef.current) {
      window.clearTimeout(videoLoadTimerRef.current)
      videoLoadTimerRef.current = null
    }
    const safetyTimer = window.setTimeout(() => {
      setVideoLoading(false)
    }, 4000)
    return () => {
      window.clearTimeout(safetyTimer)
      if (videoLoadTimerRef.current) {
        window.clearTimeout(videoLoadTimerRef.current)
        videoLoadTimerRef.current = null
      }
    }
  }, [currentVimeoId])

  useEffect(() => {
    const iframe = heroIframeRef.current
    if (!iframe) return
    const player = new Player(iframe)
    vimeoPlayerRef.current = player

    player.ready().then(() => {
      player.getDuration().then((d) => setDuration(d)).catch(() => {})
      player.setMuted(isMuted).catch(() => {})
    }).catch(() => {})

    player.on("play", () => setIsPlaying(true))
    player.on("pause", () => setIsPlaying(false))
    player.on("ended", () => {
      setIsPlaying(false)
      setControlsVisible(true)
    })
    player.on("timeupdate", (data: { seconds: number; duration: number }) => {
      if (!isScrubbingRef.current) {
        setCurrentTime(data.seconds)
        if (data.duration) setDuration(data.duration)
      }
    })
    player.on("loaded", () => {
      player.getDuration().then((d) => setDuration(d)).catch(() => {})
    })
    player.on("volumechange", (data: { volume: number; muted?: boolean }) => {
      const nextMuted = data.muted === true || data.volume === 0
      setIsMuted(nextMuted)
      if (typeof data.volume === "number" && data.volume > 0) {
        setVolume(data.volume)
        lastVolumeRef.current = data.volume
      }
    })

    return () => {
      vimeoPlayerRef.current = null
      player.destroy().catch(() => {})
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentVimeoId])

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }
    document.addEventListener("fullscreenchange", onFsChange)
    return () => document.removeEventListener("fullscreenchange", onFsChange)
  }, [])

  const scheduleHideControls = () => {
    if (controlsTimerRef.current) window.clearTimeout(controlsTimerRef.current)
    setControlsVisible(true)
    if (isPlaying && !isScrubbingRef.current) {
      controlsTimerRef.current = window.setTimeout(() => {
        setControlsVisible(false)
      }, 2200)
    }
  }

  useEffect(() => {
    if (!isPlaying) {
      if (controlsTimerRef.current) window.clearTimeout(controlsTimerRef.current)
      setControlsVisible(true)
    } else {
      scheduleHideControls()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying])

  const handleVideoLoad = () => {
    if (videoLoadTimerRef.current) window.clearTimeout(videoLoadTimerRef.current)
    videoLoadTimerRef.current = window.setTimeout(() => {
      setVideoLoading(false)
      videoLoadTimerRef.current = null
    }, 260)
  }

  const togglePlay = () => {
    const player = vimeoPlayerRef.current
    if (!player) return
    scheduleHideControls()
    if (isPlaying) {
      player.pause().catch(() => {})
    } else {
      player.play().catch(() => {})
    }
  }

  const toggleMute = () => {
    const player = vimeoPlayerRef.current
    if (!player) return
    const nextMuted = !isMuted
    setIsMuted(nextMuted)
    player.setMuted(nextMuted).catch(() => {})
    if (!nextMuted) {
      const restore = lastVolumeRef.current > 0 ? lastVolumeRef.current : 1
      setVolume(restore)
      player.setVolume(restore).catch(() => {})
    }
    scheduleHideControls()
  }

  const handleVolumeChange = (nextVal: number) => {
    const clamped = Math.max(0, Math.min(1, nextVal))
    setVolume(clamped)
    const nextMuted = clamped === 0
    setIsMuted(nextMuted)
    if (clamped > 0) lastVolumeRef.current = clamped
    const player = vimeoPlayerRef.current
    if (!player) return
    player.setVolume(clamped).catch(() => {})
    player.setMuted(nextMuted).catch(() => {})
    scheduleHideControls()
  }

  const toggleFullscreen = () => {
    const player = vimeoPlayerRef.current
    const el = heroVideoRef.current
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {})
      scheduleHideControls()
      return
    }
    // Prefer container fullscreen so our custom control bar stays visible (and doesn't cover subtitles)
    if (el && typeof el.requestFullscreen === "function") {
      el.requestFullscreen().catch(() => {
        player?.requestFullscreen?.().catch(() => {})
      })
    } else if (player && typeof player.requestFullscreen === "function") {
      // iOS Safari fallback where element fullscreen isn't supported
      player.requestFullscreen().catch(() => {})
    }
    scheduleHideControls()
  }

  const seekFromClientX = (clientX: number) => {
    const bar = progressRef.current
    const player = vimeoPlayerRef.current
    if (!bar || !player || !duration) return
    const rect = bar.getBoundingClientRect()
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
    const targetTime = ratio * duration
    setCurrentTime(targetTime)
    player.setCurrentTime(targetTime).catch(() => {})
  }

  const handleScrubDown = (e: PointerEvent<HTMLDivElement>) => {
    e.stopPropagation()
    isScrubbingRef.current = true
    setIsScrubbing(true)
    e.currentTarget.setPointerCapture(e.pointerId)
    seekFromClientX(e.clientX)
    scheduleHideControls()
  }

  const handleScrubMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isScrubbingRef.current) return
    seekFromClientX(e.clientX)
  }

  const handleScrubUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!isScrubbingRef.current) return
    isScrubbingRef.current = false
    setIsScrubbing(false)
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    scheduleHideControls()
  }

  const videoProgress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0

  const visibleCountRef = useRef(visibleCount)
  visibleCountRef.current = visibleCount

  const shiftIndustryWindow = (pos: number, start: number, count: number) => {
    let nextStart = start
    if (pos < nextStart) nextStart = pos
    else if (pos > nextStart + count - 1) nextStart = pos - (count - 1)
    return Math.max(0, Math.min(INDUSTRY_RING.length - count, nextStart))
  }

  const clearHoverIntent = () => {
    if (hoverIntentTimerRef.current) {
      window.clearTimeout(hoverIntentTimerRef.current)
      hoverIntentTimerRef.current = null
    }
  }

  useEffect(() => {
    return () => clearHoverIntent()
  }, [])

  const activateIndustry = (targetPos: number, manual = false) => {
    const clampedPos = Math.max(0, Math.min(INDUSTRY_RING.length - 1, targetPos))
    if (manual) lastIndustryActionRef.current = Date.now()
    clearHoverIntent()
    setRingNoTransition(false)
    setIndustryHoveredIdx(null)
    setIndustryIndex(clampedPos)
    setVisibleStart((prevStart) =>
      shiftIndustryWindow(clampedPos, prevStart, visibleCountRef.current)
    )
  }

  const jumpToIndustryDot = (dotIdx: number) => {
    const curStartMod =
      ((visibleStart % INDUSTRY_COUNT) + INDUSTRY_COUNT) % INDUSTRY_COUNT
    let diff = dotIdx - curStartMod
    if (diff > INDUSTRY_COUNT / 2) diff -= INDUSTRY_COUNT
    if (diff < -INDUSTRY_COUNT / 2) diff += INDUSTRY_COUNT
    const maxStart = INDUSTRY_RING.length - visibleCountRef.current
    const nextStart = Math.max(0, Math.min(maxStart, visibleStart + diff))
    lastIndustryActionRef.current = Date.now()
    clearHoverIntent()
    setRingNoTransition(false)
    setIndustryHoveredIdx(null)
    setVisibleStart(nextStart)
    setIndustryIndex(nextStart)
  }

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 700px)")
    const apply = () => setVisibleCount(mq.matches ? 2 : 3)
    apply()
    mq.addEventListener("change", apply)
    return () => mq.removeEventListener("change", apply)
  }, [])

  useEffect(() => {
    setVisibleStart((prevStart) =>
      shiftIndustryWindow(industryIndex, prevStart, visibleCount)
    )
  }, [visibleCount, industryIndex])

  /* Silently re-center the infinite ring inside the middle block after transition */
  useEffect(() => {
    let shift = 0
    if (visibleStart < 4) shift = INDUSTRY_COUNT
    else if (visibleStart >= INDUSTRY_COUNT * 2) shift = -INDUSTRY_COUNT
    if (!shift) return

    const timer = window.setTimeout(() => {
      setRingNoTransition(true)
      setIndustryIndex((prev) => prev + shift)
      setVisibleStart((prev) => prev + shift)
      setIndustryHoveredIdx((prev) => (prev === null ? null : prev + shift))
    }, 520)

    return () => {
      window.clearTimeout(timer)
    }
  }, [visibleStart])

  /* Re-enable transitions on the next painted frame after silent ring re-center */
  useEffect(() => {
    if (!ringNoTransition) return
    let raf1 = 0
    let raf2 = 0
    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setRingNoTransition(false)
      })
    })
    return () => {
      window.cancelAnimationFrame(raf1)
      window.cancelAnimationFrame(raf2)
    }
  }, [ringNoTransition])

  const stepIndustry = (delta: number, manual = true) => {
    const maxStart = INDUSTRY_RING.length - visibleCountRef.current
    const nextStart = Math.max(0, Math.min(maxStart, visibleStart + delta))
    if (manual) lastIndustryActionRef.current = Date.now()
    clearHoverIntent()
    setRingNoTransition(false)
    setIndustryHoveredIdx(null)
    setVisibleStart(nextStart)
    setIndustryIndex(nextStart)
  }

  const stepIndustryRef = useRef(stepIndustry)
  stepIndustryRef.current = stepIndustry

  const teamTransitionTimerRef = useRef<number | null>(null)
  const teamIndexRef = useRef(teamIndex)
  teamIndexRef.current = teamIndex

  const goToTeam = (nextIdx: number, dir: "next" | "prev") => {
    const cur = teamIndexRef.current
    if (cur === nextIdx) return
    teamIndexRef.current = nextIdx
    setPrevTeamIndex(cur)
    setTeamDirection(dir)
    setTeamAnimKey((k) => k + 1)
    setTeamIndex(nextIdx)
    if (teamTransitionTimerRef.current) {
      window.clearTimeout(teamTransitionTimerRef.current)
    }
    teamTransitionTimerRef.current = window.setTimeout(() => {
      setPrevTeamIndex(null)
      teamTransitionTimerRef.current = null
    }, 560)
  }

  useEffect(() => {
    return () => {
      if (teamTransitionTimerRef.current) {
        window.clearTimeout(teamTransitionTimerRef.current)
      }
    }
  }, [])

  const stepTeam = (delta: number) => {
    const dir = delta < 0 ? "prev" : "next"
    const nextIdx = (teamIndexRef.current + delta + TEAM_PHOTOS.length) % TEAM_PHOTOS.length
    goToTeam(nextIdx, dir)
  }

  const handleTeamPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    // Allow swipe/drag only on touch/pen (phone & tablet), not desktop mouse
    if (e.pointerType === "mouse") return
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

  /* Industry rail auto-play (matches V14.1: 4.7s after last interaction) */
  useEffect(() => {
    const el = industryPanelRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        industryVisibleRef.current = entries[0]?.isIntersecting ?? false
      },
      { threshold: 0.3 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  /* Click outside zoomed card collapses it back to normal size */
  useEffect(() => {
    if (zoomedCardIdx === null) return
    const handleOutside = (e: Event) => {
      const target = e.target as HTMLElement | null
      if (!target?.closest(".app-image-card")) {
        setZoomedCardIdx(null)
      }
    }
    document.addEventListener("pointerdown", handleOutside)
    return () => document.removeEventListener("pointerdown", handleOutside)
  }, [zoomedCardIdx])

  /* Auto-slide intentionally disabled for Applications per feedback */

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

  /* Preload team photos & all application images so switching tabs/slides is instant */
  useEffect(() => {
    TEAM_PHOTOS.forEach((photo) => {
      const img = new window.Image()
      img.decoding = "async"
      img.src = photo.image
    })
    INDUSTRIES.forEach((item) => {
      if (!item.image) return
      const img = new window.Image()
      img.decoding = "async"
      img.src = item.image
    })
  }, [])

  useEffect(() => {
    if (teamPaused || teamDragging) return
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (mql.matches) return
    const id = window.setInterval(() => {
      if (teamSectionVisibleRef.current && !document.hidden) {
        goToTeam((teamIndex + 1) % TEAM_PHOTOS.length, "next")
      }
    }, 5000)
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
            <div className="langtoggle" data-lang={lang} aria-label="Language">
              <span className="langtoggle-thumb" aria-hidden="true" />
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
            <div
              ref={heroVideoRef}
              className={`hero-video ${isFullscreen ? "is-fullscreen" : ""}`}
              onMouseMove={scheduleHideControls}
              onMouseEnter={scheduleHideControls}
              onMouseLeave={() => {
                if (isPlaying && !isScrubbingRef.current) setControlsVisible(false)
              }}
            >
              <div className="hero-video-stage">
                <iframe
                  ref={heroIframeRef}
                  key={currentVimeoId}
                  className="hero-video-embed"
                  width={1920}
                  height={1080}
                  src={`https://player.vimeo.com/video/${currentVimeoId}?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=0&muted=1&controls=0&dnt=1&pip=0&playsinline=1&quality=720p&title=0&byline=0&portrait=0&logourl=`}
                  title={`${t.videoTitle} — ${lang} / ${subLang}`}
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  onLoad={handleVideoLoad}
                />

                {/* Transparent tap layer to toggle play/pause cleanly */}
                <button
                  type="button"
                  className={`hero-video-tap ${!isPlaying && !videoLoading ? "is-paused" : ""}`}
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                  onClick={togglePlay}
                >
                  <span className="hero-video-center-play" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                    </svg>
                  </span>
                </button>

                <div
                  className={`hero-video-loader ${videoLoading ? "" : "is-hidden"}`}
                  aria-hidden={!videoLoading}
                >
                  <div className="hero-video-loader-ring">
                    <span className="hero-video-spinner" aria-hidden="true" />
                    <div className="hero-video-loader-disc">
                      <img
                        src={`${ASSET_BASE}/logo-footer.png`}
                        alt="RetriV™"
                        className="hero-video-loader-logo"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* YouTube-style transparent overlay control bar (hidden when not hovering) */}
              <div
                className={`hero-vbar ${controlsVisible || !isPlaying || isScrubbing ? "is-visible" : ""}`}
                onClick={(e) => e.stopPropagation()}
              >
                <div
                  ref={progressRef}
                  className={`hero-vbar-progress ${isScrubbing ? "is-scrubbing" : ""}`}
                  role="slider"
                  aria-label="Seek video"
                  aria-valuemin={0}
                  aria-valuemax={Math.round(duration)}
                  aria-valuenow={Math.round(currentTime)}
                  tabIndex={0}
                  onPointerDown={handleScrubDown}
                  onPointerMove={handleScrubMove}
                  onPointerUp={handleScrubUp}
                  onPointerCancel={handleScrubUp}
                >
                  <div className="hero-vbar-track">
                    <div
                      className="hero-vbar-fill"
                      style={{ width: `${videoProgress}%` }}
                    >
                      <span className="hero-vbar-thumb" aria-hidden="true" />
                    </div>
                  </div>
                </div>

                <div className="hero-vbar-row">
                  <div className="hero-vbar-left">
                    <button
                      type="button"
                      className="hero-vbar-btn"
                      aria-label={isPlaying ? "Pause" : "Play"}
                      onClick={togglePlay}
                    >
                      {isPlaying ? (
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <rect x="6" y="5" width="4.5" height="14" rx="1.4" />
                          <rect x="13.5" y="5" width="4.5" height="14" rx="1.4" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M7 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L8.5 4.64A1 1 0 0 0 7 5.5Z" />
                        </svg>
                      )}
                    </button>

                    <div className="hero-vbar-vol">
                      <button
                        type="button"
                        className="hero-vbar-btn"
                        aria-label={isMuted ? "Unmute" : "Mute"}
                        onClick={toggleMute}
                      >
                        {isMuted ? (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" stroke="none" />
                            <path d="m22 9-6 6M16 9l6 6" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" stroke="none" />
                            <path d="M15.5 8.5a5 5 0 0 1 0 7M18.8 5.5a9.5 9.5 0 0 1 0 13" />
                          </svg>
                        )}
                      </button>
                      <input
                        type="range"
                        className="hero-vbar-volume"
                        min={0}
                        max={1}
                        step={0.05}
                        value={isMuted ? 0 : volume}
                        aria-label="Volume"
                        style={{
                          background: `linear-gradient(90deg, #30A5D4 ${(isMuted ? 0 : volume) * 100}%, rgba(255,255,255,.35) ${(isMuted ? 0 : volume) * 100}%)`,
                        }}
                        onChange={(e) => handleVolumeChange(Number(e.target.value))}
                      />
                    </div>

                    <span className="hero-vbar-time">
                      {formatVideoTime(currentTime)}
                      <span className="hero-vbar-dur"> / {formatVideoTime(duration)}</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    className="hero-vbar-btn"
                    aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
                    onClick={toggleFullscreen}
                  >
                    {isFullscreen ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>
            <div className="hero-subtabs-wrap">
              <div className="hero-subtabs-label">{t.videoLangLabel}</div>
              <div
                className="hero-subtabs"
                role="tablist"
                aria-label={t.videoLangLabel}
              >
                {SUB_LANGS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={subLang === s.id}
                    aria-label={s.label[lang]}
                    className={`hero-subtab ${subLang === s.id ? "active" : ""}`}
                    onClick={() => setSubLang(s.id)}
                  >
                    {s.label[lang]}
                  </button>
                ))}
              </div>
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
            onPointerDown={handleTeamPointerDown}
            onPointerUp={handleTeamPointerEnd}
            onPointerCancel={handleTeamPointerEnd}
          >
            <div className="team-slides" aria-live="polite">
              {TEAM_PHOTOS.map((photo, idx) => {
                const isActive = idx === teamIndex
                const isOutgoing = prevTeamIndex !== null && idx === prevTeamIndex
                const phase = teamAnimKey % 2 === 0 ? "a" : "b"
                const cls = isActive
                  ? prevTeamIndex !== null
                    ? `team-slide is-entering-${teamDirection}-${phase}`
                    : "team-slide is-active"
                  : isOutgoing
                    ? `team-slide is-leaving-${teamDirection}-${phase}`
                    : "team-slide"
                return (
                  <img
                    key={photo.image}
                    className={cls}
                    src={photo.image}
                    alt={isActive ? photo.title[lang] : ""}
                    aria-hidden={!isActive || undefined}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                  />
                )
              })}
            </div>
            <button
              type="button"
              className="team-arrow prev"
              aria-label={t.prevPhoto}
              onPointerDown={(e) => e.stopPropagation()}
              onPointerUp={(e) => e.stopPropagation()}
              onClick={() => stepTeam(-1)}
            >
              ‹
            </button>
            <button
              type="button"
              className="team-arrow next"
              aria-label={t.nextPhoto}
              onPointerDown={(e) => e.stopPropagation()}
              onPointerUp={(e) => e.stopPropagation()}
              onClick={() => stepTeam(1)}
            >
              ›
            </button>
          </div>
        </div>

        {/* Awards band */}
        <div className="wrap">
          <div id="awards" className="award-band reveal">
            <div className="award-grid">
              <article className="award-item">
                <div className="award-frame">
                  <div className="award-branch left" aria-hidden="true">
                    <img
                      src={`${ASSET_BASE}/awards/laurel-right.png`}
                      alt=""
                      decoding="async"
                    />
                  </div>
                  <div className="award-center">
                    <AwardDividerSvg />
                    <strong className="award-prize">{t.prize0}</strong>
                    <h4>Net Zero Challenge 2025</h4>
                    <p className="award-scope">
                      <span className="award-scope-prefix">{t.scope0Prefix}</span>
                      <span className="award-scope-name">
                        <span className="award-scope-piece">{t.scope0A}</span>{" "}
                        <span className="award-scope-piece">{t.scope0B}</span>
                      </span>
                    </p>
                    <AwardDividerSvg />
                  </div>
                  <div className="award-branch right" aria-hidden="true">
                    <img
                      src={`${ASSET_BASE}/awards/laurel-right.png`}
                      alt=""
                      decoding="async"
                    />
                  </div>
                </div>
              </article>

              <article className="award-item">
                <div className="award-frame">
                  <div className="award-branch left" aria-hidden="true">
                    <img
                      src={`${ASSET_BASE}/awards/laurel-right.png`}
                      alt=""
                      decoding="async"
                    />
                  </div>
                  <div className="award-center">
                    <AwardDividerSvg />
                    <strong className="award-prize">{t.prize1}</strong>
                    <h4>ClimateLaunchpad Vietnam 2026</h4>
                    <p className="award-scope">
                      {t.scope1.includes("\n") ? (
                        <>
                          <span className="award-scope-prefix">{t.scope1.split("\n")[0]}</span>
                          <span className="award-scope-name">{t.scope1.split("\n")[1]}</span>
                        </>
                      ) : (
                        t.scope1
                      )}
                    </p>
                    <AwardDividerSvg />
                  </div>
                  <div className="award-branch right" aria-hidden="true">
                    <img
                      src={`${ASSET_BASE}/awards/laurel-right.png`}
                      alt=""
                      decoding="async"
                    />
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* ============ APPLICATIONS — OPT 2: ARCHITECTURAL HAIRLINE RAIL ============ */}
      <section id="applications" className="section-apps section-apps--hairline">
        <div className="wrap hr-container">
          <div className="section-head opt3-top-head reveal">
            <h2>{t.appTitle}</h2>
            <p className="app-lead">{t.appLead}</p>
          </div>

          <div className="hr-header reveal">
            <nav ref={hrRailRef} className="hr-rail" aria-label={t.appTitle}>
              {OPT3_SECTORS.map((sec, idx) => {
                const isCurrent = idx === activeSectorIdx
                return (
                  <button
                    key={sec.en}
                    type="button"
                    className={`hr-rail-item ${isCurrent ? "is-active" : ""}`}
                    aria-current={isCurrent ? "true" : undefined}
                    onClick={() => jumpToSector(sec.en)}
                  >
                    {sec[lang]}
                  </button>
                )
              })}
            </nav>
          </div>

          <div className="hr-main reveal">
            <div className="opt3-right">
              <div
                ref={industryPanelRef}
                className="app-expand-wrap opt3-expand-wrap hr-panels-stage"
                aria-label={t.appTitle}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                    e.preventDefault()
                    stepSectorNav(e.key === "ArrowRight" ? 1 : -1)
                  }
                }}
              >
                {OPT3_SECTORS.map((sec, secIdx) => {
                  const isPanelActive = secIdx === selectedSectorIdx
                  const items = INDUSTRIES.filter((i) => i.sector.en === sec.en)
                  const maxS = Math.max(0, items.length - visibleCount)
                  const start = isPanelActive ? Math.min(sectorSlideStart, maxS) : 0
                  const lastVis = Math.min(items.length - 1, start + visibleCount - 1)
                  return (
                    <div
                      key={sec.en}
                      aria-hidden={!isPanelActive || undefined}
                      className={[
                        "app-expand hr-sector-panel",
                        isPanelActive ? "is-active" : "is-inactive",
                        isPanelActive && zoomedCardIdx !== null ? "has-hover" : "",
                        isPanelActive
                          ? sectorSlideDir === "prev"
                            ? "hr-rail-prev"
                            : "hr-rail-next"
                          : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      {items.map((item, idx) => {
                        const isHidden = idx < start || idx > lastVis
                        const isExpanded =
                          isPanelActive && !isHidden && zoomedCardIdx === idx
                        const isLastVisible = idx === lastVis
                        return (
                          <button
                            key={item.key}
                            type="button"
                            data-industry-index={idx}
                            tabIndex={!isPanelActive || isHidden ? -1 : 0}
                            aria-hidden={!isPanelActive || isHidden || undefined}
                            aria-pressed={isExpanded}
                            aria-label={item.label[lang]}
                            className={[
                              "app-image-card",
                              isExpanded ? "expanded" : "",
                              isHidden ? "is-hidden" : "",
                              isLastVisible ? "is-last-visible" : "",
                            ]
                              .filter(Boolean)
                              .join(" ")}
                            onClick={() => {
                              if (isPanelActive && !isHidden) {
                                setZoomedCardIdx((prev) => (prev === idx ? null : idx))
                              }
                            }}
                          >
                            <img src={item.image} alt="" loading="eager" decoding="sync" />
                            <span className="app-image-label">{item.label[lang]}</span>
                          </button>
                        )
                      })}
                    </div>
                  )
                })}
              </div>

              <div className="hr-controls">
                <button
                  type="button"
                  className="opt3-arrow-btn prev"
                  aria-label={t.prevApp}
                  onClick={() => stepSectorNav(-1)}
                >
                  <svg viewBox="0 0 28 24" fill="none" aria-hidden="true">
                    <path
                      d="M22 12H6M12 6L6 12L12 18"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <div className="carousel-dots" aria-label={t.appTitle}>
                  {OPT3_SECTORS.map((sec, idx) => {
                    const isActive = idx === selectedSectorIdx
                    return (
                      <button
                        key={sec.en}
                        type="button"
                        className={isActive ? "active" : ""}
                        aria-current={isActive ? "true" : undefined}
                        aria-label={sec[lang]}
                        onClick={() => jumpToSector(sec.en)}
                      />
                    )
                  })}
                </div>
                <button
                  type="button"
                  className="opt3-arrow-btn next"
                  aria-label={t.nextApp}
                  onClick={() => stepSectorNav(1)}
                >
                  <svg viewBox="0 0 28 24" fill="none" aria-hidden="true">
                    <path
                      d="M6 12H22M16 6L22 12L16 18"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CONNECT ============ */}
      <section id="connect" className="section-connect">
        <div className="wrap reveal">
          <div className="connect-head">
            <h2>{t.connectTitle}</h2>
          </div>
          <div className="connect-opt2">
            <a
              className="opt2-tile opt2-tile--web"
              href="https://www.retriv.vn/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ borderColor: "#30A5D4", color: "#30A5D4" }}
            >
              <span className="opt2-icon" aria-hidden="true">
                <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="rtWebBadge" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#3CB4E4" />
                      <stop offset="100%" stopColor="#0D81B3" />
                    </linearGradient>
                  </defs>
                  <rect width="48" height="48" rx="3.2" fill="url(#rtWebBadge)" />
                  <circle cx="24" cy="24" r="13.5" fill="none" stroke="#fff" strokeWidth="2.6" />
                  <ellipse cx="24" cy="24" rx="6.2" ry="13.5" fill="none" stroke="#fff" strokeWidth="2.3" />
                  <path d="M11 24H37" stroke="#fff" strokeWidth="2.3" strokeLinecap="round" />
                  <path d="M13.6 17.4C16.8 18.8 20.3 19.5 24 19.5C27.7 19.5 31.2 18.8 34.4 17.4" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M13.6 30.6C16.8 29.2 20.3 28.5 24 28.5C27.7 28.5 31.2 29.2 34.4 30.6" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </span>
              <span className="opt2-text">
                <strong>Website</strong>
              </span>
            </a>

            <a
              className="opt2-tile"
              href="mailto:retriv@vnfoods.vn"
              style={{ borderColor: "#4e78c6", color: "#4e78c6" }}
            >
              <span className="opt2-icon" aria-hidden="true">
                <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
                  <path fill="#FFFFFF" d="M262.8 139.5l497.4-2.5v219.2s59.7 25.8 66.9 30.5c21.6 14.3 53.6 20 53.6 92.3v323.7c0 41.2-33.4 74.5-74.5 74.5H216.4c-41.2 0-74.5-33.4-74.5-74.5V497c0-5.4 0.6-15.2 0-27-1.3-25.8 3.7-51.1 29.7-70.2 15.1-11.1 34.5-18.5 51-25.9 22.4-10.1 40.2-17.9 40.2-17.9V139.5z" />
                  <path fill="#E6E6E6" d="M262.8 399.8l-38.7 17.3-0.4 0.2c-16.2 6.4-26.4 12.4-32.6 18.5l71.8 38.8v-74.8zM797.8 416.7L760.2 400v74.4l70.6-38.2c-6.5-5.6-16.9-11.5-33-19.5z" />
                  <path fill="#4e78c6" d="M252.6 753.6V560.7c0-5.5-4.5-10-10-10s-10 4.5-10 10v192.9c0 19.5 15.9 35.4 35.4 35.4h298.8c5.5 0 10-4.5 10-10s-4.5-10-10-10H267.9c-8.4-0.1-15.3-7-15.3-15.4z" />
                  <path fill="#4e78c6" d="M302.8 368.6zM878 437.7c0 0.2 0.1 0.3 0.1 0.4 0-0.1-0.1-0.3-0.1-0.4zM607.2 475.5c15.4-8.5 27.6-20.2 35.1-33.4 2.4-2.2 3.8-5.1 4-8.3 0.3-0.8 0.7-1.7 1-2.5h-1c-0.2-6.8-5.9-12.2-12.8-12.2-6.6 0-12.1 5-12.7 11.6h-0.2c-9.9 12.4-23 21.1-39.2 27.3-16.2 6.2-35.6 10.2-58.2 10.2-23.4 0-42.8-4.6-61-12-17.9-7.2-33-19.9-43.2-36.2-10-16.1-15-33.3-15-53 0-20.2 5.1-39.6 14.1-58.3 8.7-18.3 22.8-33.4 40.4-43.4 17.8-10.3 38.2-15.6 63.7-15.6 30.1 0 53.6 7.9 70.4 23.3 16.8 15.4 21.8 34.6 21.8 57.5 0 12.8-1.6 25.1-7.5 37-5.9 11.9-11.7 18.4-21.3 25.5-7.1 5.4-23.1 11.7-27.7 11.7-1.5 0-2.8-0.6-3.9-1.8-1.1-1.1-1.6-2.9-1.6-5.2 0.3-4.3 1-8.6 2-12.9l21-80.3c1-1.8 1.8-3.7 1.8-5.9l-0.1-0.6 0.1-0.4h-0.1v-0.1c0-6.7-5.6-12.2-12.4-12.2-3.3 0-6.4 1.2-8.8 3.5-2.3 2.3-3.7 5.4-3.7 8.7l0.1 1.1c0 0.8 0.3 1.5 0.5 2.2l-1.3 4.7c-8-12.7-26.8-20.5-43.7-20.5-14.3 0-35.7 9.9-50.3 32.2-10.8 17.1-17 36.7-17.8 56.8-0.6 17.7 4.7 33.4 15 44 10.3 10.6 23 13.7 30.9 13.7 14.5 0 27.4-5.3 38.5-15.9 1.1 4.8 3.9 9 7.9 11.8 3.9 2.7 9.8 4.1 17.7 4.1 29.1 0 55.9-15.2 70.7-35.6 12.7-17.3 19.8-40.6 19.8-64.3 0-19.9-3.2-38.3-13-55.1-9.8-16.8-22.4-29.8-40.9-38.9-18.5-9.1-39.6-13.7-63.4-13.7-28 0-53 5.7-74.8 17-21.8 11.3-39 28.3-51.5 50.8-12.6 22.6-18.9 46.9-18.9 73.1-0.2 23.1 5.5 45.8 16.6 66.1 11.2 20.9 29 37.4 50.6 47.2 22.7 10.4 49.5 15.6 80.7 15.6 32 0 59.3-6.1 81.6-18.4zM530 368.6c-3.7 10.9-8 19.2-13 24.9-3.5 4-7.1 6.9-10.6 8.8-4.7 2.6-8.2 4.6-13.6 4.6-7.2 0-16.3-2.8-21.1-8.4-4.9-5.6-7.3-14.3-7.3-26.1 0-8.8 4.6-19 8.1-30.4 3.5-11.4 8.7-17.2 15.6-23.4 6.9-6.2 13.2-7.9 21.3-7.9 7.6 0 15.6 2.2 20.5 7.8 5 5.6 8.1 10 8.1 20.5 0.1 9.3-4.4 18.7-8 29.6z" />
                  <path fill="#4e78c6" d="M878.1 438.1c0-0.2-0.1-0.3-0.1-0.4-8.7-30.2-37.2-44.3-62.8-57l-0.4-0.2-54.6-24.4V137l-497.4 2.5V356l-54.2 24.2c-31.1 12.3-66.7 32.3-66.7 77.5v345.1c0 41 33.4 74.4 74.4 74.4h590c41 0 74.4-33.4 74.4-74.4V457.7c0-7.2-0.9-13.7-2.6-19.6zM760.2 400l37.6 16.8c16.2 8 26.5 13.9 33 19.4l-70.6 38.2V400z m-457.4-31.4V179.3l417.4-2.1V496l-199 107.7c-6.1 3.3-13.5 3.3-19.6 0L302.8 496.2V368.6z m-40 31.2v74.8L191 435.7c6.2-6.1 71.8-35.9 71.8-35.9z m577.9 403c0 19-15.4 34.4-34.4 34.4h-590c-19 0-34.4-15.4-34.4-34.4V476.3L482.4 639c9 4.9 18.9 7.3 28.9 7.3 9.9 0 19.8-2.4 28.9-7.3l300.5-162.7v326.5z" />
                </svg>
              </span>
              <span className="opt2-text">
                <strong>Email</strong>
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
              <span className="opt2-text">
                <strong>LinkedIn</strong>
              </span>
            </a>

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
              <span className="opt2-text">
                <strong>Facebook</strong>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ============ FOLLOW CTA ============ */}
      <section className="follow-cta follow-cta-glow">
        <div className="wrap">
          <div className="follow-cta-inner reveal">
            <div className="eyebrow">{t.followEyebrow}</div>
            <p>
              {t.followText.split(/(\[br-m\]|\[br-d\])/).map((part, i) => {
                if (part === "[br-m]") return <br key={i} className="mobile-br" />
                if (part === "[br-d]") return <br key={i} className="desktop-br" />
                return part
              })}
            </p>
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
@import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap');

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
  --rt-font: "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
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
  display:flex; align-items:center; gap:10px; font-size:clamp(14px,2.2vw,18px); font-weight:700;
  letter-spacing:.02em; line-height:1.5; color:var(--rt-white); margin-bottom:16px; opacity:.95;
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
  position:relative; display:grid; grid-template-columns:1fr 1fr; align-items:center;
  background:var(--rt-white); border:1px solid var(--rt-border);
  border-radius:999px; padding:3px; flex:0 0 auto; isolation:isolate;
}
.retriv-page .langtoggle-thumb{
  position:absolute; top:3px; left:3px; bottom:3px; width:calc(50% - 3px);
  border-radius:999px; background:var(--rt-blue); z-index:0; pointer-events:none;
  box-shadow:0 2px 8px rgba(48,165,212,.32);
  transform:translateX(0);
  transition:transform .32s cubic-bezier(.22,1,.36,1);
}
.retriv-page .langtoggle[data-lang="en"] .langtoggle-thumb{
  transform:translateX(100%);
}
.retriv-page .langtoggle button{
  position:relative; z-index:1;
  border:none; background:transparent; color:var(--rt-text-soft); font-weight:700; font-size:11px;
  padding:6px 12px; min-height:30px; min-width:42px; border-radius:999px; cursor:pointer;
  transition:color .24s ease;
}
.retriv-page .langtoggle button.active{background:transparent; color:var(--rt-white);}
@media(min-width:640px){
  .retriv-page nav{padding:12px var(--rt-gutter); gap:16px;}
  .retriv-page .langtoggle button{font-size:13px; padding:8px 16px; min-height:36px; min-width:52px;}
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
  letter-spacing:-.02em; line-height:1.24; text-shadow:0 1px 4px rgba(20,55,95,.45);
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

.retriv-page .hero-media{display:flex; flex-direction:column; gap:14px; width:100%;}
.retriv-page .hero-video{
  position:relative; border-radius:12px; overflow:hidden; width:100%;
  background:#0d233a;
  border:1px solid rgba(255,255,255,.28);
  display:flex; flex-direction:column;
  box-shadow:0 20px 50px rgba(12,48,88,.28);
}
.retriv-page .hero-video-stage{
  position:relative; width:100%; aspect-ratio:16/9; background:#ffffff; overflow:hidden;
}
.retriv-page .hero-video .hero-video-embed{
  width:100%; height:100%; display:block; border:0; background:#ffffff;
}
.retriv-page .hero-video-loader{
  position:absolute; inset:0; z-index:5;
  display:flex; align-items:center; justify-content:center;
  background:radial-gradient(circle at center, #ffffff 42%, #eef7fc 100%);
  opacity:1; visibility:visible;
  transition:opacity .35s ease, visibility .35s ease;
}
.retriv-page .hero-video-loader.is-hidden{
  opacity:0; visibility:hidden; pointer-events:none;
}
.retriv-page .hero-video-loader-ring{
  position:relative;
  width:clamp(132px, 22vw, 192px);
  height:clamp(132px, 22vw, 192px);
  display:grid;
  place-items:center;
}
.retriv-page .hero-video-spinner{
  position:absolute; inset:0;
  border-radius:50%;
  border:4px solid rgba(48,165,212,.16);
  border-top-color:var(--rt-blue);
  border-right-color:rgba(48,165,212,.5);
  animation:rt-video-spin .85s linear infinite;
}
.retriv-page .hero-video-loader-disc{
  width:calc(100% - 20px);
  height:calc(100% - 20px);
  border-radius:50%;
  background:linear-gradient(145deg, #134a78 0%, #0d365c 100%);
  display:flex; align-items:center; justify-content:center;
  padding:14%;
  box-shadow:0 8px 22px rgba(13,54,92,.22);
}
.retriv-page .hero-video-loader-logo{
  width:100%; height:100%; object-fit:contain;
  filter:drop-shadow(0 2px 6px rgba(0,0,0,.18));
}
@keyframes rt-video-spin{
  to{transform:rotate(360deg);}
}

/* ===== CUSTOM GLASSMORPHISM VIMEO CONTROL BAR ===== */
.retriv-page .hero-video:fullscreen,
.retriv-page .hero-video.is-fullscreen{
  position:fixed; inset:0; z-index:99999;
  width:100vw; height:100vh; max-width:none;
  display:flex; flex-direction:column;
  border-radius:0; border:0; background:#000;
  opacity:1 !important; transform:none !important;
}
.retriv-page .hero-video:fullscreen .hero-video-stage,
.retriv-page .hero-video.is-fullscreen .hero-video-stage{
  flex:1 1 auto; width:100%; height:auto; min-height:0;
  max-height:none; aspect-ratio:auto; background:#000;
}
.retriv-page .hero-video:fullscreen .hero-video-embed,
.retriv-page .hero-video.is-fullscreen .hero-video-embed{
  width:100%; height:100%; background:#000;
}
.retriv-page .hero-video-tap{
  position:absolute; inset:0; z-index:2;
  background:transparent; border:0; padding:0;
  display:grid; place-items:center;
  cursor:pointer;
  -webkit-tap-highlight-color:transparent;
}
.retriv-page .hero-video-center-play{
  position:relative;
  width:clamp(54px, 11vw, 66px);
  height:clamp(54px, 11vw, 66px);
  border-radius:50%;
  background:linear-gradient(135deg, rgba(48,165,212,.92) 0%, rgba(8,125,173,.95) 100%);
  border:2px solid rgba(255,255,255,.88);
  color:#fff;
  display:grid; place-items:center;
  box-shadow:0 0 0 7px rgba(48,165,212,.22), 0 12px 32px rgba(10,48,86,.34);
  opacity:0; transform:scale(.82);
  transition:opacity .25s ease, transform .28s cubic-bezier(.22,1,.36,1), box-shadow .28s ease;
}
.retriv-page .hero-video-center-play::before{
  content:''; position:absolute; inset:-9px; border-radius:50%;
  border:1.5px solid rgba(255,255,255,.65);
  opacity:0; pointer-events:none;
}
.retriv-page .hero-video-center-play svg{
  width:clamp(22px, 4.6vw, 27px);
  height:clamp(22px, 4.6vw, 27px);
  margin-left:0;
  filter:drop-shadow(0 2px 4px rgba(0,0,0,.22));
}
.retriv-page .hero-video-tap.is-paused .hero-video-center-play{
  opacity:1; transform:scale(1);
}
.retriv-page .hero-video-tap.is-paused .hero-video-center-play::before{
  animation:rt-play-pulse 2.2s ease-out infinite;
}
.retriv-page .hero-video-tap.is-paused:hover .hero-video-center-play{
  transform:scale(1.09);
  box-shadow:0 0 0 11px rgba(48,165,212,.28), 0 16px 38px rgba(8,125,173,.42);
}
.retriv-page .hero-video-tap.is-paused:active .hero-video-center-play{
  transform:scale(.94);
}
@keyframes rt-play-pulse{
  0%{opacity:.7; transform:scale(.92);}
  100%{opacity:0; transform:scale(1.38);}
}

.retriv-page .hero-vbar{
  position:absolute; left:0; right:0; bottom:0; z-index:3;
  display:flex; flex-direction:column; gap:2px;
  padding:20px clamp(10px, 2vw, 14px) clamp(6px, 1.4vw, 10px);
  background:linear-gradient(0deg, rgba(0,0,0,.52) 0%, rgba(0,0,0,.18) 58%, transparent 100%);
  color:#fff;
  opacity:0; transform:translateY(6px); pointer-events:none;
  transition:opacity .24s ease, transform .24s cubic-bezier(.22,1,.36,1);
}
.retriv-page .hero-vbar.is-visible{
  opacity:1; transform:translateY(0); pointer-events:auto;
}
.retriv-page .hero-vbar-row{
  display:flex; align-items:center; justify-content:space-between; gap:8px;
}
.retriv-page .hero-vbar-left{
  display:flex; align-items:center; gap:clamp(4px, 1.2vw, 8px); min-width:0;
}
.retriv-page .hero-video:fullscreen .hero-vbar,
.retriv-page .hero-video.is-fullscreen .hero-vbar{
  padding:28px 22px 14px;
}
.retriv-page .hero-vbar-btn{
  width:clamp(28px, 5vw, 32px);
  height:clamp(28px, 5vw, 32px);
  flex:0 0 auto;
  border:0; border-radius:50%; padding:0;
  background:transparent; color:#fff;
  display:grid; place-items:center;
  cursor:pointer;
  transition:background .18s ease, color .18s ease, transform .14s ease;
}
.retriv-page .hero-vbar-btn svg{width:17px; height:17px; display:block;}
.retriv-page .hero-vbar-btn:hover{background:rgba(255,255,255,.16); color:#7fd8fa;}
.retriv-page .hero-vbar-btn:active{transform:scale(.9);}

.retriv-page .hero-vbar-time{
  font-size:clamp(11px, 2.2vw, 12.5px);
  font-weight:600;
  font-variant-numeric:tabular-nums;
  white-space:nowrap;
  color:rgba(255,255,255,.92);
  flex:0 0 auto;
  letter-spacing:.01em;
}
.retriv-page .hero-vbar-dur{color:rgba(255,255,255,.6);}
@media(max-width:420px){
  .retriv-page .hero-vbar-dur{display:none;}
}

.retriv-page .hero-vbar-vol{
  display:flex; align-items:center; gap:0; flex:0 0 auto;
}
.retriv-page .hero-vbar-volume{
  -webkit-appearance:none; appearance:none;
  width:0; opacity:0; margin:0; pointer-events:none;
  height:4px; border-radius:999px;
  outline:none; cursor:pointer;
  transition:width .24s cubic-bezier(.22,1,.36,1), opacity .2s ease, margin-left .24s cubic-bezier(.22,1,.36,1), height .16s ease;
}
.retriv-page .hero-vbar-vol:hover .hero-vbar-volume,
.retriv-page .hero-vbar-vol:focus-within .hero-vbar-volume{
  width:68px; opacity:1; margin-left:6px; pointer-events:auto;
}
.retriv-page .hero-vbar-volume:hover{height:5px;}
.retriv-page .hero-vbar-volume::-webkit-slider-thumb{
  -webkit-appearance:none; appearance:none;
  width:12px; height:12px; border-radius:50%;
  background:#fff;
  box-shadow:0 0 0 2px rgba(48,165,212,.45), 0 1px 4px rgba(0,0,0,.35);
  cursor:pointer;
}
.retriv-page .hero-vbar-volume::-moz-range-thumb{
  width:12px; height:12px; border-radius:50%; border:0;
  background:#fff;
  box-shadow:0 0 0 2px rgba(48,165,212,.45), 0 1px 4px rgba(0,0,0,.35);
  cursor:pointer;
}
@media(max-width:559px){
  .retriv-page .hero-vbar-volume{display:none;}
}

.retriv-page .hero-vbar-progress{
  flex:1 1 auto; min-width:40px;
  height:24px;
  display:flex; align-items:center;
  cursor:pointer;
  touch-action:none;
}
.retriv-page .hero-vbar-track{
  position:relative; width:100%; height:4px;
  border-radius:999px;
  background:rgba(255,255,255,.26);
  transition:height .16s ease;
}
.retriv-page .hero-vbar-progress:hover .hero-vbar-track,
.retriv-page .hero-vbar-progress.is-scrubbing .hero-vbar-track{
  height:6px;
}
.retriv-page .hero-vbar-fill{
  position:relative; height:100%; min-width:0;
  border-radius:999px;
  background:linear-gradient(90deg, #30A5D4 0%, #6DD4F8 100%);
}
.retriv-page .hero-vbar-thumb{
  position:absolute; right:-6px; top:50%; transform:translateY(-50%) scale(0);
  width:12px; height:12px; border-radius:50%;
  background:#fff;
  box-shadow:0 0 0 3px rgba(48,165,212,.45), 0 2px 6px rgba(0,0,0,.35);
  transition:transform .16s cubic-bezier(.22,1,.36,1);
}
.retriv-page .hero-vbar-progress:hover .hero-vbar-thumb,
.retriv-page .hero-vbar-progress.is-scrubbing .hero-vbar-thumb{
  transform:translateY(-50%) scale(1);
}
.retriv-page .hero-subtabs-wrap{
  display:flex; flex-direction:column; gap:10px; width:100%;
}
.retriv-page .hero-subtabs-label{
  color:var(--rt-white); font-size:14px; font-weight:600; letter-spacing:.01em; line-height:1.3;
  text-align:left;
}
.retriv-page .hero-subtabs{
  display:flex; flex-wrap:nowrap; gap:8px; justify-content:space-between; width:100%;
}
.retriv-page .hero-subtab{
  position:relative; z-index:2;
  display:inline-flex; align-items:center; justify-content:center;
  padding:7px 10px;
  background:transparent;
  border:1.5px solid rgba(255,255,255,.55);
  border-radius:999px; cursor:pointer;
  color:var(--rt-white);
  font-size:15px; font-weight:600; letter-spacing:.02em; line-height:1.2;
  -webkit-tap-highlight-color:transparent;
  transition:background .2s ease, color .2s ease, border-color .2s ease, transform .2s ease;
  flex:1 1 0; min-width:0;
}
.retriv-page .hero-subtab:hover{
  background:rgba(255,255,255,.15);
  border-color:rgba(255,255,255,.9);
}
.retriv-page .hero-subtab.active{
  z-index:3;
  background:var(--rt-white);
  color:var(--rt-blue);
  border-color:var(--rt-white);
}
@media(max-width:639px){
  .retriv-page .hero-subtabs{
    display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:8px; justify-content:center;
  }
  .retriv-page .hero-subtab{width:100%; padding-left:8px; padding-right:8px;}
}

@media(min-width:640px){
  .retriv-page .hero{padding:84px 0 68px;}
  .retriv-page .hero .lead{font-size:18.5px;}
}
@media(min-width:960px){
  .retriv-page .hero{
    min-height:calc(100dvh - 93px);
    display:flex; align-items:center;
    padding:72px 0;
  }
  .retriv-page .hero-grid{display:grid; grid-template-columns:1.05fr .95fr; gap:44px; align-items:center;}
}

/* ===== REVEAL ANIMATION ===== */
.retriv-page .reveal{opacity:0; transform:translateY(24px); transition:opacity .7s ease, transform .7s ease;}
.retriv-page .reveal.in{opacity:1; transform:translateY(0);}
.retriv-page .rt-fade-in{animation:rt-fade .4s cubic-bezier(.2,.8,.2,1) both;}
@keyframes rt-fade{ from{opacity:.55; transform:translateY(6px);} to{opacity:1; transform:translateY(0);} }
.retriv-page .rt-slide-next{animation:rt-slide-in-right .42s cubic-bezier(.22,.61,.36,1) both;}
.retriv-page .rt-slide-prev{animation:rt-slide-in-left .42s cubic-bezier(.22,.61,.36,1) both;}
@keyframes rt-slide-in-right{ from{opacity:.55; transform:translateX(28px);} to{opacity:1; transform:translateX(0);} }
@keyframes rt-slide-in-left{ from{opacity:.55; transform:translateX(-28px);} to{opacity:1; transform:translateX(0);} }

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

/* ===== OPT 2: ARCHITECTURAL HAIRLINE RAIL (ZERO BOX/BADGE) ===== */
.retriv-page .hr-container{
  width:min(1320px, calc(100% - 32px));
}
.retriv-page .hr-header{
  display:flex;
  align-items:center;
  justify-content:center;
  gap:24px;
  padding-bottom:0;
  margin-bottom:10px;
  border-bottom:0;
}
.retriv-page .hr-active-wrap{
  min-width:0;
}
.retriv-page .hr-active-title{
  display:inline-block;
  padding:0.06em 0 0.14em;
  font-size:clamp(26px, 2.8vw, 40px);
  font-weight:900;
  line-height:1.18;
  letter-spacing:-0.025em;
  color:var(--rt-navy);
  animation:opt3-sector-in .38s cubic-bezier(.22,.61,.36,1) both;
}
.retriv-page .hr-rail{
  display:flex;
  align-items:center;
  flex-wrap:nowrap;
  justify-content:flex-start;
  justify-content:safe center;
  width:100%;
  gap:8px;
  padding:4px 4px 14px;
  overflow-x:auto;
  -webkit-overflow-scrolling:touch;
  scroll-snap-type:x mandatory;
  scroll-behavior:smooth;
  scrollbar-width:none;
}
.retriv-page .hr-rail::-webkit-scrollbar{display:none;}
.retriv-page .hr-rail-item{
  position:relative;
  flex:0 0 auto;
  scroll-snap-align:start;
  padding:9px 18px;
  margin-bottom:0;
  border:0;
  border-radius:10px;
  background:transparent;
  font-size:15px;
  font-weight:700;
  color:rgba(18,56,92,0.46);
  cursor:pointer;
  white-space:nowrap;
  transition:color .22s ease, background .22s ease, box-shadow .22s ease;
}
.retriv-page .hr-rail-item:focus{
  outline:none;
}
.retriv-page .hr-rail-item:hover{
  color:var(--rt-navy);
}
.retriv-page .hr-rail-item.is-active{
  background:var(--rt-blue);
  color:var(--rt-white);
  box-shadow:0 6px 16px rgba(48,165,212,.26);
}
.retriv-page .hr-rail-item.is-active:hover{
  color:var(--rt-white);
}
.retriv-page .hr-panels-stage{
  position:relative;
  display:block;
  overflow:hidden;
}
.retriv-page .hr-sector-panel.is-inactive{
  position:absolute;
  inset:0;
  opacity:0;
  visibility:hidden;
  pointer-events:none;
  z-index:0;
}
.retriv-page .hr-sector-panel.is-active{
  position:relative;
  opacity:1;
  visibility:visible;
  pointer-events:auto;
  z-index:1;
}
.retriv-page .app-expand.hr-rail-next{
  animation:hr-rail-in-right .38s cubic-bezier(.22,.61,.36,1) both;
}
.retriv-page .app-expand.hr-rail-prev{
  animation:hr-rail-in-left .38s cubic-bezier(.22,.61,.36,1) both;
}
@keyframes hr-rail-in-right{
  from{opacity:.55; transform:translate3d(20px, 0, 0);}
  to{opacity:1; transform:translate3d(0, 0, 0);}
}
@keyframes hr-rail-in-left{
  from{opacity:.55; transform:translate3d(-20px, 0, 0);}
  to{opacity:1; transform:translate3d(0, 0, 0);}
}
.retriv-page .hr-controls{
  display:flex;
  align-items:center;
  justify-content:center;
  gap:18px;
  padding-top:16px;
}
.retriv-page .hr-counter{
  font-size:15px;
  font-weight:800;
  letter-spacing:.08em;
  color:var(--rt-navy);
  font-variant-numeric:tabular-nums;
}
.retriv-page .hr-counter-sep{
  color:#9db9c8;
  font-weight:500;
}
.retriv-page .hr-controls .carousel-dots{
  padding:0;
  display:flex;
  align-items:center;
  gap:8px;
}
.retriv-page .hr-controls .carousel-dots button{
  border:0; background:#d2e6ef; width:8px; height:8px; border-radius:999px;
  transition:width .22s ease, background .22s ease;
}
.retriv-page .hr-controls .carousel-dots button.active{
  background:var(--rt-blue); width:26px;
}
.retriv-page .hr-arrows{
  display:flex;
  align-items:center;
  gap:10px;
}
@media(max-width:960px){
  .retriv-page .hr-header{
    padding-bottom:0;
    margin-bottom:16px;
    border-bottom:0;
  }
  .retriv-page .hr-rail{
    gap:6px;
    padding:4px 4px 14px;
    justify-content:flex-start;
  }
  .retriv-page .hr-rail-item{
    font-size:14px;
    padding:8px 14px;
    margin-bottom:0;
  }
  .retriv-page .hr-controls{
    gap:10px;
    padding-top:14px;
  }
  .retriv-page .hr-controls .carousel-dots{
    gap:4px;
  }
  .retriv-page .hr-controls .carousel-dots button{
    width:5px; height:5px;
  }
  .retriv-page .hr-controls .carousel-dots button.active{
    width:16px;
  }
}

/* ===== OPT 3: 1/5 PRECISION DIAL (STYLE A) | 4/5 CAROUSEL ===== */
.retriv-page .section-apps--dial{
  position:relative;
  overflow:hidden;
}
.retriv-page .opt3-dial-stage{
  position:absolute;
  left:-365px;
  top:57%;
  transform:translateY(-50%);
  width:520px;
  height:520px;
  z-index:0;
  pointer-events:none;
  user-select:none;
}
.retriv-page .opt3-dial-wheel{
  position:relative;
  width:100%;
  height:100%;
  border-radius:50%;
  transition:transform .78s cubic-bezier(.22,.9,.28,1);
  will-change:transform;
}
.retriv-page .opt3-dial-ring--outer{
  position:absolute;
  inset:0;
  border-radius:50%;
  border:1.5px solid rgba(48,165,212,0.18);
  background:radial-gradient(circle, transparent 50%, rgba(48,165,212,0.06) 86%, rgba(48,165,212,0.02) 100%);
}
.retriv-page .opt3-dial-ticks{
  position:absolute;
  inset:0;
  border-radius:50%;
}
.retriv-page .opt3-dial-tickmark{
  position:absolute;
  left:50%; top:0;
  width:1.5px; height:9px;
  margin-left:-0.75px;
  border-radius:2px;
  background:rgba(48,165,212,0.22);
  transform-origin:0.75px 260px;
}
.retriv-page .opt3-dial-tickmark.is-mid{
  height:14px;
  background:rgba(48,165,212,0.34);
}
.retriv-page .opt3-dial-tickmark.is-major{
  width:2.5px; height:20px;
  margin-left:-1.25px;
  background:rgba(48,165,212,0.62);
  transform-origin:1.25px 260px;
}
.retriv-page .opt3-dial-active-arc{
  position:absolute;
  inset:-2px;
  border-radius:50%;
  background:conic-gradient(from 60deg, transparent 0deg, rgba(48,165,212,0.12) 12deg, #30A5D4 28deg, rgba(48,165,212,0.12) 44deg, transparent 56deg);
  -webkit-mask:radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px));
  mask:radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px));
  pointer-events:none;
}
.retriv-page .opt3-dial-hub{
  position:absolute;
  left:50%; top:50%;
  width:140px; height:140px;
  transform:translate(-50%, -50%);
  border-radius:50%;
  background:transparent;
  border:1.5px solid rgba(48,165,212,0.18);
}
.retriv-page .opt3-dial-spoke{
  position:absolute;
  left:50%; top:50%;
  width:260px; height:0;
  transform-origin:0 0;
  display:flex; align-items:center;
}
.retriv-page .opt3-dial-label-wrap{
  position:absolute;
  left:278px;
  display:flex;
  flex-direction:column;
  align-items:flex-start;
  gap:4px;
  width:230px;
  opacity:0;
  transform-origin:left center;
  transition:opacity .38s ease, transform .78s cubic-bezier(.22,.9,.28,1);
}
.retriv-page .opt3-dial-spoke.is-active .opt3-dial-label-wrap{
  opacity:1;
}
.retriv-page .opt3-dial-text{
  display:inline-block;
  padding:0.14em 0 0.22em;
  white-space:normal;
  text-wrap:balance;
  text-align:left;
  font-size:clamp(32px, 2.9vw, 42px);
  font-weight:900;
  line-height:1.24;
  letter-spacing:-0.025em;
  background:linear-gradient(135deg, #103A63 0%, #1F7EB2 58%, #30A5D4 100%);
  -webkit-background-clip:text;
  background-clip:text;
  -webkit-text-fill-color:transparent;
  color:#144B7A;
}

.retriv-page .opt3-container{
  position:relative;
  z-index:1;
  width:min(1320px, calc(100% - 32px));
}
.retriv-page .opt3-top-head{
  margin:0 auto clamp(24px, 3.8dvh, 42px);
  max-width:none;
  text-align:center;
}
.retriv-page .opt3-split{
  display:grid;
  grid-template-columns:minmax(180px, 1fr) minmax(0, 4fr);
  gap:clamp(16px, 2.4vw, 36px);
  align-items:center;
}
.retriv-page .opt3-left{
  min-height:1px;
}
.retriv-page .opt3-right{
  min-width:0;
}
.retriv-page .app-expand-wrap.opt3-expand-wrap{
  padding:0;
}
.retriv-page .opt3-controls{
  display:flex;
  align-items:center;
  justify-content:center;
  gap:18px;
  padding-top:18px;
}
.retriv-page .opt3-controls .carousel-dots{
  padding:0;
  display:flex;
  align-items:center;
  gap:8px;
}
.retriv-page .opt3-controls .carousel-dots button{
  border:0; background:#d2e6ef; width:8px; height:8px; border-radius:999px;
  transition:width .22s ease, background .22s ease;
}
.retriv-page .opt3-controls .carousel-dots button.active{
  background:var(--rt-blue); width:26px;
}
.retriv-page .opt3-arrow-btn{
  width:32px;
  height:32px;
  padding:0;
  border:0;
  border-radius:0;
  background:transparent;
  color:var(--rt-navy);
  box-shadow:none;
  display:grid;
  place-items:center;
  cursor:pointer;
  transition:color .2s ease, transform .18s ease;
}
.retriv-page .opt3-arrow-btn svg{width:22px; height:22px; display:block;}
.retriv-page .opt3-arrow-btn:hover{
  color:var(--rt-blue);
}
.retriv-page .opt3-arrow-btn.prev:hover{transform:translateX(-2px);}
.retriv-page .opt3-arrow-btn.next:hover{transform:translateX(2px);}
.retriv-page .opt3-arrow-btn:active{
  color:var(--rt-blue);
  transform:scale(.9);
}
@media(max-width:960px){
  .retriv-page .opt3-dial-stage{display:none;}
  .retriv-page .opt3-split{
    grid-template-columns:1fr;
    gap:0;
  }
  .retriv-page .opt3-left{display:none;}
  .retriv-page .opt3-controls{gap:12px;}
  .retriv-page .opt3-arrow-btn{width:36px; height:36px;}
}
.retriv-page .section-apps{
  padding:36px 0 48px; background:var(--rt-light);
  border-top:1px solid var(--rt-border); border-bottom:1px solid var(--rt-border);
}
.retriv-page .section-apps .section-head{margin:0 auto 28px; max-width:none; text-align:center;}
.retriv-page .section-apps .app-lead{
  margin:12px auto 0; max-width:580px;
  font-size:clamp(14px, 1.8vw, 16px); line-height:1.6;
  color:var(--rt-text-soft); text-wrap:balance;
}
@media(min-width:900px){
  .retriv-page .section-apps .app-lead{max-width:none; white-space:nowrap;}
}
@media(min-width:720px){
  .retriv-page .section-apps{
    min-height:100dvh;
    display:flex; align-items:center;
    padding:clamp(32px, 5dvh, 56px) 0;
  }
  .retriv-page .section-apps .section-head{
    margin-bottom:clamp(24px, 3.8dvh, 42px);
  }
}

.retriv-page .app-expand{
  --app-gap:13px;
  display:flex; width:100%;
  height:clamp(300px, min(37vw, 64dvh), 540px);
  overflow:hidden; align-items:stretch; isolation:isolate;
  touch-action:pan-y;
}
.retriv-page .app-image-card{
  position:relative; display:block; flex:1 1 0; min-width:0;
  margin-right:var(--app-gap);
  overflow:hidden; padding:0; border:0;
  border-radius:var(--rt-radius-card);
  cursor:pointer; isolation:isolate; background:#e6f2f8;
  opacity:1;
  transition:
    flex-grow .48s cubic-bezier(.22,.61,.36,1),
    margin-right .48s cubic-bezier(.22,.61,.36,1),
    opacity .32s ease;
  will-change:flex-grow, opacity;
  text-align:left; color:var(--rt-white);
}
.retriv-page .app-expand[data-no-transition="true"] .app-image-card,
.retriv-page .app-expand[data-no-transition="true"] .app-image-card::after,
.retriv-page .app-expand[data-no-transition="true"] .app-image-card .app-image-label{
  transition:none !important;
}
.retriv-page .app-image-card.is-last-visible{margin-right:0;}
.retriv-page .app-image-card.is-hidden{
  flex-grow:0 !important;
  flex-basis:0 !important;
  min-width:0;
  margin-right:0;
  opacity:0;
  pointer-events:none;
}
.retriv-page .app-image-card.expanded{flex-grow:3.25;}
.retriv-page .app-image-card img{
  display:block; width:100%; height:100%;
  position:absolute; inset:0; object-fit:cover; object-position:center;
}
.retriv-page .app-image-card::after{
  content:''; position:absolute; inset:0; z-index:1; pointer-events:none;
  background:linear-gradient(180deg, rgba(12,40,84,.82) 0%, rgba(18,40,72,.26) 36%, rgba(6,27,45,.18) 100%);
  transition:background .32s ease;
}
.retriv-page .app-image-card.expanded::after{
  background:linear-gradient(180deg, rgba(11,40,77,.80) 0%, rgba(16,44,76,.18) 32%, transparent 62%);
}
.retriv-page .app-image-card .app-image-label{
  position:absolute; z-index:2; top:20px; left:50%;
  width:260px; margin-left:-130px;
  text-align:center;
  text-wrap:balance;
  white-space:pre-line; word-break:normal;
  font-size:24px; font-weight:750;
  line-height:1.24; letter-spacing:-.25px; color:var(--rt-white);
  text-shadow:0 1px 6px rgba(0,0,0,.55);
  transform-origin:top center;
  transform:scale(.92) translateZ(0);
  opacity:.96;
  transition:transform .44s cubic-bezier(.22,.61,.36,1), opacity .2s ease;
  will-change:transform, opacity;
  pointer-events:none;
}
.retriv-page .app-expand.has-hover .app-image-card:not(.expanded) .app-image-label{
  transform:scale(.82) translateZ(0);
  opacity:0;
  transition-duration:.15s;
}
.retriv-page .app-image-card.expanded .app-image-label{
  transform:scale(1.14) translateZ(0);
  opacity:1;
}
.retriv-page .app-image-card.is-hidden .app-image-label{
  transform:scale(.92) translateZ(0);
  opacity:0;
  transition-duration:.14s;
}
.retriv-page .app-image-card:focus-visible{
  outline:3px solid var(--rt-blue); outline-offset:-3px;
}

.retriv-page .app-expand-wrap{
  position:relative;
  display:flex;
  align-items:center;
  padding:0 78px;
}
.retriv-page .app-side-btn{
  position:absolute;
  top:50%;
  transform:translateY(-50%);
  z-index:4;
  width:54px;
  height:54px;
  padding:0;
  border:1.5px solid #d5e7f0;
  border-radius:50%;
  background:var(--rt-white);
  color:var(--rt-navy);
  box-shadow:0 6px 18px rgba(24,62,102,.10);
  display:grid;
  place-items:center;
  cursor:pointer;
  transition:color .22s ease, background .22s ease, border-color .22s ease, box-shadow .22s ease, transform .18s ease;
}
.retriv-page .app-side-btn.prev{left:0;}
.retriv-page .app-side-btn.next{right:0;}
.retriv-page .app-side-btn svg{
  width:18px;
  height:32px;
  display:block;
  transition:transform .24s cubic-bezier(.22,.61,.36,1);
}
.retriv-page .app-side-btn.prev svg{margin-right:2px;}
.retriv-page .app-side-btn.next svg{margin-left:2px;}
.retriv-page .app-side-btn:hover{
  color:var(--rt-blue);
  background:#f0f9fd;
  border-color:var(--rt-blue);
  box-shadow:0 8px 22px rgba(48,165,212,.22);
}
.retriv-page .app-side-btn.prev:hover svg{transform:translateX(-2px);}
.retriv-page .app-side-btn.next:hover svg{transform:translateX(2px);}
.retriv-page .app-side-btn:active{
  color:var(--rt-white);
  background:var(--rt-blue);
  border-color:var(--rt-blue);
  transform:translateY(-50%) scale(.92);
}
.retriv-page .app-side-btn.prev:active svg{transform:translateX(-3px);}
.retriv-page .app-side-btn.next:active svg{transform:translateX(3px);}
.retriv-page .app-side-btn:focus-visible{
  outline:2px solid var(--rt-blue);
  outline-offset:2px;
}

.retriv-page .app-navigation{
  display:flex; justify-content:center; align-items:center;
  gap:14px; padding-top:18px;
}
.retriv-page .app-nav-btn{
  display:none;
  width:34px; height:34px; padding:0;
  border-radius:50%;
  border:1px solid #d2e5ec;
  background:var(--rt-white);
  color:var(--rt-navy);
  place-items:center;
  cursor:pointer;
  transition:color .2s ease, background .2s ease, border-color .2s ease, transform .16s ease;
}
.retriv-page .app-nav-btn svg{width:17px; height:17px; display:block;}
.retriv-page .app-nav-btn:hover{
  background:#e7f5fb; border-color:var(--rt-blue); color:var(--rt-blue);
}
.retriv-page .app-nav-btn:active{
  background:var(--rt-blue); border-color:var(--rt-blue); color:var(--rt-white);
  transform:scale(.92);
}
.retriv-page .app-navigation .carousel-dots{
  padding:0; display:flex; align-items:center; gap:8px;
}
.retriv-page .app-navigation .carousel-dots button{
  border:0; background:#d2e6ef; width:8px; height:8px; border-radius:999px;
  transition:width .22s ease, background .22s ease;
}
.retriv-page .app-navigation .carousel-dots button.active{
  background:var(--rt-blue); width:26px;
}

@media(min-width:701px) and (max-width:1023px){
  .retriv-page .app-expand-wrap{padding:0 58px;}
  .retriv-page .app-side-btn{width:44px; height:44px;}
  .retriv-page .app-side-btn svg{width:15px; height:26px;}
  .retriv-page .app-image-card .app-image-label{
    width:200px; margin-left:-100px; font-size:20px;
    transform:scale(.9) translateZ(0);
  }
  .retriv-page .app-image-card.expanded .app-image-label{
    transform:scale(1.12) translateZ(0);
  }
}

@media(max-width:700px){
  .retriv-page .section-apps .section-head{margin-bottom:24px;}
  .retriv-page .app-expand-wrap{padding:0;}
  .retriv-page .app-side-btn{display:none;}
  .retriv-page .app-nav-btn{display:grid;}
  .retriv-page .app-expand{
    --app-gap:10px;
    height:268px;
    overflow:hidden;
  }
  .retriv-page .app-image-card{
    flex:1 1 0; min-width:0; border-radius:var(--rt-radius-card);
  }
  .retriv-page .app-image-card.is-hidden{
    flex-grow:0; flex-basis:0; margin-right:0; opacity:0;
  }
  .retriv-page .app-image-card.expanded{flex-grow:2.8;}
  .retriv-page .app-image-card .app-image-label{
    top:14px; left:50%; width:156px; margin-left:-78px;
    font-size:18px; line-height:1.22; letter-spacing:-.2px;
    transform:scale(.88) translateZ(0);
  }
  .retriv-page .app-expand.has-hover .app-image-card:not(.expanded) .app-image-label{
    transform:scale(.76) translateZ(0);
    opacity:0;
  }
  .retriv-page .app-image-card.expanded .app-image-label{
    transform:scale(1.12) translateZ(0);
    opacity:1;
  }
  .retriv-page .app-image-card.is-hidden .app-image-label{
    transform:scale(.88) translateZ(0);
    opacity:0;
  }
  .retriv-page .app-navigation{padding-top:14px; gap:12px;}
}

@media (prefers-reduced-motion: reduce){
  .retriv-page .app-image-card,
  .retriv-page .app-image-card::after,
  .retriv-page .app-image-card .app-image-label,
  .retriv-page .app-side-btn,
  .retriv-page .app-side-btn svg,
  .retriv-page .app-nav-btn{transition:none;}
}

/* ===== VISION, TEAM & AWARDS ===== */
.retriv-page .section-vision{
  padding:68px 0;
  background:linear-gradient(125deg, #EDF7FC 0%, #F2FAF4 100%);
}
.retriv-page .vision-copy{text-align:center;}
@media(min-width:900px){
  .retriv-page .section-vision{padding:92px 0;}
  .retriv-page .vision-copy{text-align:left;}
}

.retriv-page .team-card{
  position:relative; border-radius:var(--rt-radius-card); overflow:hidden;
  aspect-ratio:1.65/1; background:#C9DCE6; box-shadow:var(--rt-shadow-md);
  touch-action:pan-y; user-select:none; -webkit-user-select:none;
  cursor:grab;
}
@media(min-width:1024px){
  .retriv-page .team-card{cursor:default;}
}
.retriv-page .team-card[data-dragging="true"]{cursor:grabbing;}
.retriv-page .team-slides{
  position:absolute; inset:0; overflow:hidden;
}
.retriv-page .team-slide{
  position:absolute; inset:0;
  width:100%; height:100%;
  object-fit:cover;
  pointer-events:none;
  opacity:0;
  z-index:0;
  transform:translate3d(0, 0, 0);
  backface-visibility:hidden;
  will-change:transform, opacity;
}
.retriv-page .team-slide.is-active{
  opacity:1;
  z-index:2;
  transform:translate3d(0, 0, 0);
}
.retriv-page .team-slide.is-entering-next-a{
  opacity:1; z-index:2;
  animation:rt-team-in-right-a .52s cubic-bezier(.22,.8,.28,1) both;
}
.retriv-page .team-slide.is-entering-next-b{
  opacity:1; z-index:2;
  animation:rt-team-in-right-b .52s cubic-bezier(.22,.8,.28,1) both;
}
.retriv-page .team-slide.is-leaving-next-a{
  opacity:1; z-index:1;
  animation:rt-team-out-left-a .52s cubic-bezier(.22,.8,.28,1) both;
}
.retriv-page .team-slide.is-leaving-next-b{
  opacity:1; z-index:1;
  animation:rt-team-out-left-b .52s cubic-bezier(.22,.8,.28,1) both;
}
.retriv-page .team-slide.is-entering-prev-a{
  opacity:1; z-index:2;
  animation:rt-team-in-left-a .52s cubic-bezier(.22,.8,.28,1) both;
}
.retriv-page .team-slide.is-entering-prev-b{
  opacity:1; z-index:2;
  animation:rt-team-in-left-b .52s cubic-bezier(.22,.8,.28,1) both;
}
.retriv-page .team-slide.is-leaving-prev-a{
  opacity:1; z-index:1;
  animation:rt-team-out-right-a .52s cubic-bezier(.22,.8,.28,1) both;
}
.retriv-page .team-slide.is-leaving-prev-b{
  opacity:1; z-index:1;
  animation:rt-team-out-right-b .52s cubic-bezier(.22,.8,.28,1) both;
}
@keyframes rt-team-in-right-a{
  from{transform:translate3d(100%, 0, 0);}
  to{transform:translate3d(0, 0, 0);}
}
@keyframes rt-team-in-right-b{
  from{transform:translate3d(100%, 0, 0);}
  to{transform:translate3d(0, 0, 0);}
}
@keyframes rt-team-out-left-a{
  from{transform:translate3d(0, 0, 0);}
  to{transform:translate3d(-100%, 0, 0);}
}
@keyframes rt-team-out-left-b{
  from{transform:translate3d(0, 0, 0);}
  to{transform:translate3d(-100%, 0, 0);}
}
@keyframes rt-team-in-left-a{
  from{transform:translate3d(-100%, 0, 0);}
  to{transform:translate3d(0, 0, 0);}
}
@keyframes rt-team-in-left-b{
  from{transform:translate3d(-100%, 0, 0);}
  to{transform:translate3d(0, 0, 0);}
}
@keyframes rt-team-out-right-a{
  from{transform:translate3d(0, 0, 0);}
  to{transform:translate3d(100%, 0, 0);}
}
@keyframes rt-team-out-right-b{
  from{transform:translate3d(0, 0, 0);}
  to{transform:translate3d(100%, 0, 0);}
}
.retriv-page .team-arrow{
  position:absolute; z-index:4; top:50%; transform:translateY(-50%);
  width:40px; height:40px; border-radius:50%;
  border:1.5px solid rgba(255,255,255,.85);
  background:rgba(15,52,86,.45); backdrop-filter:blur(4px);
  color:var(--rt-white); font-size:24px; line-height:1;
  display:grid; place-items:center;
  transition:background .2s ease, border-color .2s ease, transform .2s ease;
}
.retriv-page .team-arrow.prev{left:12px;}
.retriv-page .team-arrow.next{right:12px;}
.retriv-page .team-arrow:hover{
  background:var(--rt-blue); border-color:var(--rt-blue);
  transform:translateY(-50%) scale(1.06);
}

.retriv-page .award-band{
  margin-top:44px; border-top:1px solid #CEE4EC; padding-top:44px;
}
.retriv-page .award-grid{
  display:grid; grid-template-columns:1fr; gap:36px; align-items:stretch;
}
@media(min-width:900px){
  .retriv-page .award-grid{grid-template-columns:1fr 1fr; gap:clamp(48px, 6vw, 88px);}
}
.retriv-page .award-item{
  position:relative; overflow:visible; cursor:default;
  display:flex; align-items:center; justify-content:center; text-align:center;
  padding:12px 6px;
  background:transparent; border:none; box-shadow:none;
  transition:transform .35s cubic-bezier(.22,1,.36,1);
}
.retriv-page .award-item::before{
  content:''; position:absolute; inset:-10px; z-index:0; pointer-events:none;
  border-radius:50%;
  background:radial-gradient(ellipse at 50% 50%, rgba(255,233,138,.40) 0%, rgba(246,209,101,.14) 42%, rgba(246,209,101,0) 72%);
  opacity:0; transform:scale(.82);
  transition:opacity .42s ease, transform .45s cubic-bezier(.22,1,.36,1);
}
.retriv-page .award-item:hover{transform:translateY(-4px);}
.retriv-page .award-item:hover::before{opacity:1; transform:scale(1.06);}

.retriv-page .award-frame{
  position:relative; z-index:1;
  display:grid;
  grid-template-columns:clamp(74px, 21vw, 108px) minmax(0, 1fr) clamp(74px, 21vw, 108px);
  align-items:center;
  gap:clamp(4px, 1.5vw, 10px);
  width:100%; max-width:620px;
}
@media(min-width:900px){
  .retriv-page .award-frame{
    grid-template-columns:clamp(104px, 9.8vw, 134px) minmax(0, 1fr) clamp(104px, 9.8vw, 134px);
    gap:10px;
  }
}

.retriv-page .award-branch{
  position:relative;
  width:100%;
  aspect-ratio:138 / 282;
  pointer-events:none;
  filter:drop-shadow(0 4px 10px rgba(196,138,24,.24));
  transition:transform .42s cubic-bezier(.22,1,.36,1), filter .35s ease;
}
.retriv-page .award-branch img{
  width:100%; height:100%; object-fit:contain; display:block;
}
.retriv-page .award-branch.left img{transform:scaleX(-1);}
.retriv-page .award-item:hover .award-branch.left{
  transform:translateX(-5px) rotate(-2deg) scale(1.04);
  filter:drop-shadow(0 0 14px rgba(246,209,101,.68)) brightness(1.07);
}
.retriv-page .award-item:hover .award-branch.right{
  transform:translateX(5px) rotate(2deg) scale(1.04);
  filter:drop-shadow(0 0 14px rgba(246,209,101,.68)) brightness(1.07);
}

.retriv-page .award-center{
  display:flex; flex-direction:column; align-items:center; justify-content:center;
  gap:6px; padding:6px 2px; min-width:0;
}
.retriv-page .award-divider{
  width:clamp(120px, 34vw, 210px);
  height:14px;
  display:block;
  flex:0 0 auto;
}
.retriv-page .award-prize{
  display:inline-block;
  margin:0;
  padding:.26em 0 .06em;
  font-size:clamp(20px, 5vw, 29px);
  line-height:1.3; font-weight:800; letter-spacing:.03em;
  text-transform:uppercase;
  background:linear-gradient(110deg, #8F5B0D 0%, #D99B20 24%, #FFF1A6 46%, #C7891A 68%, #8A560B 100%);
  background-size:220% auto;
  -webkit-background-clip:text; background-clip:text;
  color:transparent;
  animation:rt-gold-shimmer 4.2s linear infinite;
}
@media(min-width:900px){
  .retriv-page .award-prize{font-size:clamp(24px, 2.2vw, 31px);}
}
.retriv-page .award-item:hover .award-prize{
  animation-duration:1.8s;
  filter:drop-shadow(0 0 12px rgba(252,216,96,.62));
}
.retriv-page .award-center h4{
  font-size:clamp(16px, 4vw, 22px); margin:2px 0 4px; color:var(--rt-blue); font-weight:800; line-height:1.25;
  text-wrap:balance;
}
@media(min-width:900px){
  .retriv-page .award-center h4{font-size:clamp(17px, 1.7vw, 22px);}
}
.retriv-page .award-scope{
  font-size:clamp(12.5px, 3.1vw, 15px); line-height:1.48; color:#233d52; font-weight:500;
  margin-bottom:4px; text-wrap:balance;
}
.retriv-page .award-scope-prefix,
.retriv-page .award-scope-name{display:block;}
.retriv-page .award-scope-piece{white-space:nowrap;}

@keyframes rt-gold-shimmer{
  0%{background-position:200% center;}
  100%{background-position:-20% center;}
}
@media (prefers-reduced-motion: reduce){
  .retriv-page .award-prize{animation:none;}
}

/* ===== CONNECT SECTION ===== */
.retriv-page .section-connect{padding:68px 0; background:var(--rt-white); text-align:center;}
@media(min-width:720px){ .retriv-page .section-connect{padding:88px 0;} }
.retriv-page .section-connect h2{font-size:clamp(24px,3.8vw,40px); margin-bottom:clamp(28px,4vw,44px); text-wrap:balance;}
.retriv-page .connect-lead{font-size:17.5px; color:var(--rt-text-soft); margin-bottom:32px;}
.retriv-page .connect-head{max-width:680px; margin:0 auto;}
@media(min-width:900px){
  .retriv-page .connect-head{max-width:none;}
  .retriv-page .section-connect h2{white-space:nowrap;}
}

.retriv-page .connect-opt2{
  display:grid; grid-template-columns:repeat(2, 1fr); gap:12px;
  max-width:540px; margin:0 auto;
}
.retriv-page .opt2-tile{
  display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px;
  height:142px; padding:16px 10px;
  border:2px solid; border-radius:14px; background:var(--rt-white);
  box-shadow:var(--rt-shadow-sm);
  transition:transform .22s ease, box-shadow .22s ease;
}
.retriv-page .opt2-icon{width:44px; height:44px; flex:0 0 44px; display:flex; align-items:center; justify-content:center;}
.retriv-page .opt2-icon svg{width:100%; height:100%; display:block;}
.retriv-page .opt2-tile strong{display:block; font-size:15px; font-weight:800; line-height:1.2;}
.retriv-page .opt2-tile small{display:block; font-size:12.5px; color:var(--rt-text-soft); margin-top:2px; overflow-wrap:anywhere;}

@media(min-width:560px){
  .retriv-page .connect-opt2{gap:16px; max-width:580px;}
  .retriv-page .opt2-tile{height:156px; padding:18px 12px;}
  .retriv-page .opt2-icon{width:48px; height:48px; flex-basis:48px;}
  .retriv-page .opt2-tile strong{font-size:15.5px;}
}
@media(min-width:760px){
  .retriv-page .connect-opt2{grid-template-columns:repeat(4, 1fr); gap:20px; max-width:900px;}
  .retriv-page .opt2-tile{height:164px;}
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

/* ===== FOLLOW CTA (mirrored from EcosystemVnf with RetriV hero treatment) ===== */
.retriv-page .follow-cta{
  background:transparent;
  padding:72px 0; text-align:center; border:none;
}
.retriv-page .follow-cta-inner{max-width:720px; margin:0 auto;}
.retriv-page .follow-cta .eyebrow{
  color:var(--rt-white); border-bottom:none; display:inline-block;
  font-size:clamp(20px,3.2vw,26px); letter-spacing:.08em;
  text-transform:none; padding-bottom:0; margin-bottom:20px;
}
.retriv-page .follow-cta-inner p{
  color:rgba(255,255,255,.94); font-size:clamp(16px,3.2vw,21px);
  line-height:1.7; font-weight:400; margin-top:10px; text-wrap:balance;
}
.retriv-page .desktop-br{display:none;}
.retriv-page .mobile-br{display:inline;}
@media(min-width:960px){
  .retriv-page .desktop-br{display:inline;}
  .retriv-page .mobile-br{display:none;}
}
@media(min-width:640px){
  .retriv-page .follow-cta{padding:92px 0;}
  .retriv-page .follow-cta .eyebrow{font-size:clamp(24px,3.6vw,30px);}
}
.retriv-page .follow-cta-glow{
  position:relative;
  overflow:hidden;
  background-color:var(--rt-blue);
}
.retriv-page .follow-cta-glow::before{
  content:'';
  position:absolute; inset:0; z-index:0; pointer-events:none;
  background:url('${HERO_BG_URL}') center 58%/cover no-repeat;
}
.retriv-page .follow-cta-glow::after{
  content:'';
  position:absolute; inset:0; z-index:1; pointer-events:none;
  background:linear-gradient(125deg, rgba(22,74,120,.82) 0%, rgba(8,125,166,.80) 52%, rgba(48,165,212,.84) 100%);
}
.retriv-page .follow-cta-glow .wrap{position:relative; z-index:3;}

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
  .retriv-page .rt-fade-in, .retriv-page .rt-slide-next, .retriv-page .rt-slide-prev, .retriv-page .team-slide, .retriv-page .back-to-top, .retriv-page .award-copy strong, .retriv-page .rt-sparkle{animation:none;}
}
`
