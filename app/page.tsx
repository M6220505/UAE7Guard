"use client"

import { FormEvent, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Globe2, LockKeyhole, Radar, Search, ShieldCheck } from "lucide-react"
import { useAuth } from "@/components/auth-provider"
import { useI18n } from "@/lib/i18n"

const copy = {
  en: {
    navAction: "Open security console",
    title: "Know the address before you trust the transaction.",
    intro: "UAE7Guard checks blockchain addresses against live abuse intelligence and turns the evidence into a clear decision.",
    scannerTitle: "Check an address",
    scannerNote: "No wallet connection. No transaction signing.",
    address: "Wallet or contract address",
    addressPlaceholder: "Paste the address you want to verify",
    network: "Network",
    scan: "Run security check",
    scanning: "Checking live sources...",
    safe: "No direct abuse report found",
    risky: "Known risk signals detected",
    reports: "source reports",
    score: "risk score",
    sources: "Intelligence sources",
    sourceCopy: "ChainAbuse, BitcoinAbuse and Etherscan are queried through the UAE7Guard risk service.",
    monitoring: "Continuous monitoring",
    monitoringCopy: "Watch selected wallets and surface suspicious movement without surrendering custody.",
    escrow: "Transaction safeguards",
    escrowCopy: "Use documented escrow workflows and an auditable dispute trail for peer-to-peer transfers.",
    networks: "Ethereum · Bitcoin · Polygon · Arbitrum · Optimism · zkSync",
    evidence: "Evidence first. Scores second.",
    evidenceCopy: "Every result identifies what was found, where it came from, and when the check ran. If a source is unavailable, UAE7Guard says so.",
    dashboard: "Enter dashboard",
    privacy: "UAE7Guard does not ask for seed phrases or private keys.",
    statNetworks: "supported networks",
    statSources: "abuse intelligence sources",
    statLanguages: "Arabic and English",
    statModules: "security modules",
  },
  ar: {
    navAction: "افتح منصة الحماية",
    title: "اعرف العنوان قبل أن تثق بالمعاملة.",
    intro: "يتحقق UAE7Guard من عناوين البلوك تشين عبر مصادر بلاغات مباشرة، ثم يحول الأدلة إلى قرار واضح.",
    scannerTitle: "افحص عنوانًا",
    scannerNote: "لا ربط للمحفظة ولا توقيع للمعاملات.",
    address: "عنوان المحفظة أو العقد",
    addressPlaceholder: "الصق العنوان الذي تريد التحقق منه",
    network: "الشبكة",
    scan: "ابدأ فحص الحماية",
    scanning: "جارٍ التحقق من المصادر المباشرة...",
    safe: "لم يتم العثور على بلاغ احتيال مباشر",
    risky: "تم اكتشاف مؤشرات مخاطر معروفة",
    reports: "بلاغات مصدرية",
    score: "درجة المخاطر",
    sources: "مصادر المعلومات",
    sourceCopy: "يتم فحص ChainAbuse وBitcoinAbuse وEtherscan من خلال خدمة مخاطر UAE7Guard.",
    monitoring: "مراقبة مستمرة",
    monitoringCopy: "راقب المحافظ المحددة واكتشف التحركات المشبوهة دون التخلي عن ملكية أصولك.",
    escrow: "ضمان المعاملات",
    escrowCopy: "استخدم إجراءات ضمان موثقة وسجل نزاعات قابلًا للتدقيق للتحويلات بين الأفراد.",
    networks: "Ethereum · Bitcoin · Polygon · Arbitrum · Optimism · zkSync",
    evidence: "الأدلة أولًا، والدرجة ثانيًا.",
    evidenceCopy: "كل نتيجة توضح ما تم العثور عليه ومصدره ووقت الفحص. وإذا تعذر الوصول إلى مصدر، يذكر UAE7Guard ذلك بوضوح.",
    dashboard: "ادخل لوحة التحكم",
    privacy: "لن يطلب UAE7Guard العبارة السرية أو المفتاح الخاص.",
    statNetworks: "شبكات مدعومة",
    statSources: "مصادر معلومات الاحتيال",
    statLanguages: "العربية والإنجليزية",
    statModules: "وحدات حماية",
  },
} as const

type ScanResult = {
  isScam?: boolean
  riskScore?: number
  reportCount?: number
  warning?: string
}

export default function HomePage() {
  const { locale, setLocale } = useI18n()
  const { isAuthenticated } = useAuth()
  const text = copy[locale]
  const [address, setAddress] = useState("")
  const [network, setNetwork] = useState("ethereum")
  const [result, setResult] = useState<ScanResult | null>(null)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function scan(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setError("")
    setResult(null)

    try {
      const response = await fetch("/api/wallet/scam-check", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ address: address.trim(), network }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || "Security check failed")
      setResult({
        isScam: Boolean(data.isScam ?? data.is_scam),
        riskScore: typeof data.riskScore === "number" ? data.riskScore : data.risk_score,
        reportCount: typeof data.reportCount === "number" ? data.reportCount : data.report_count,
        warning: data.warning,
      })
    } catch (scanError) {
      setError(scanError instanceof Error ? scanError.message : "Security check failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#07110d] text-[#eef7f1]" dir={locale === "ar" ? "rtl" : "ltr"}>
      <header className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-10 lg:px-16">
        <Link href="/" className="flex items-center gap-3" aria-label="UAE7Guard home">
          <ShieldCheck className="h-8 w-8 text-[#9cc8ad]" strokeWidth={1.6} />
          <span className="text-lg font-semibold tracking-[-0.02em]">UAE7Guard</span>
        </Link>
        <div className="flex items-center gap-3 sm:gap-6">
          <button
            type="button"
            onClick={() => setLocale(locale === "en" ? "ar" : "en")}
            className="flex items-center gap-2 text-sm text-[#a9b9af] transition-colors hover:text-white"
            aria-label={locale === "en" ? "Switch to Arabic" : "Switch to English"}
          >
            <Globe2 className="h-4 w-4" />
            {locale === "en" ? "العربية" : "English"}
          </button>
          <Link
            href={isAuthenticated ? "/dashboard" : "/login"}
            className="bg-[#d9eadf] px-4 py-2.5 text-sm font-semibold text-[#07110d] transition-colors hover:bg-white sm:px-5"
          >
            {text.navAction}
          </Link>
        </div>
      </header>

      <section className="mx-auto flex min-h-[calc(100svh-5rem)] max-w-[1440px] flex-col justify-center gap-12 px-5 pb-16 pt-8 sm:px-10 lg:px-16">
        <div className="grid items-end gap-8 lg:grid-cols-[1.35fr_0.65fr]">
          <h1 className="max-w-5xl text-5xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-7xl lg:text-[5.6rem]">
            {text.title}
          </h1>
          <div className="max-w-xl lg:pb-1">
            <p className="text-lg leading-8 text-[#a9b9af]">{text.intro}</p>
            <p className="mt-5 text-sm leading-6 text-[#8fa098]">{text.networks}</p>
          </div>
        </div>

        <div className="relative w-full bg-[#0c1b14] p-5 sm:p-8">
          <div className="absolute inset-y-0 start-0 w-1 bg-[#799f87]" aria-hidden="true" />
          <div className="mb-9 flex items-start justify-between gap-6">
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.03em]">{text.scannerTitle}</h2>
              <p className="mt-2 text-sm text-[#82958a]">{text.scannerNote}</p>
            </div>
            <Radar className="h-7 w-7 shrink-0 text-[#9cc8ad]" strokeWidth={1.5} />
          </div>

          <form onSubmit={scan} className="grid items-end gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(12rem,0.7fr)_minmax(14rem,0.8fr)]">
            <div className="min-w-0">
              <label htmlFor="wallet-address" className="mb-2 block text-sm text-[#c2d0c7]">{text.address}</label>
              <input
                id="wallet-address"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                placeholder={text.addressPlaceholder}
                required
                autoComplete="off"
                className="h-14 w-full bg-[#07110d] px-4 text-base text-white outline-none ring-1 ring-[#26392f] transition focus:ring-[#8eb59c]"
              />
            </div>
            <div>
              <label htmlFor="network" className="mb-2 block text-sm text-[#c2d0c7]">{text.network}</label>
              <select
                id="network"
                value={network}
                onChange={(event) => setNetwork(event.target.value)}
                className="h-14 w-full bg-[#07110d] px-4 text-white outline-none ring-1 ring-[#26392f] focus:ring-[#8eb59c]"
              >
                <option value="ethereum">Ethereum</option>
                <option value="bitcoin">Bitcoin</option>
                <option value="polygon">Polygon</option>
                <option value="arbitrum">Arbitrum</option>
                <option value="optimism">Optimism</option>
                <option value="zksync">zkSync</option>
              </select>
            </div>
            <button
              type="submit"
              disabled={loading || !address.trim()}
              className="flex h-14 w-full items-center justify-center gap-3 bg-[#d9eadf] px-5 font-semibold text-[#07110d] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:bg-[#53645a] disabled:text-[#9aa79f]"
            >
              <Search className="h-5 w-5" />
              {loading ? text.scanning : text.scan}
            </button>
          </form>

          {error && <p role="alert" className="mt-5 bg-[#321615] px-4 py-3 text-sm text-[#ffc8c1]">{error}</p>}
          {result && (
            <div aria-live="polite" className="mt-5 bg-[#07110d] p-5">
              <p className={`font-semibold ${result.isScam ? "text-[#ffaaa1]" : "text-[#a9d7b8]"}`}>
                {result.isScam ? text.risky : text.safe}
              </p>
              <div className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-sm text-[#a9b9af]">
                {typeof result.reportCount === "number" && <span>{result.reportCount} {text.reports}</span>}
                {typeof result.riskScore === "number" && <span>{result.riskScore}/100 {text.score}</span>}
              </div>
              {result.warning && <p className="mt-3 text-sm text-[#d7c79f]">{result.warning}</p>}
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#0c1b14] text-[#eef7f1]" aria-label={locale === "ar" ? "إحصائيات المنصة" : "Platform statistics"}>
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-x-8 gap-y-10 px-5 py-12 sm:px-10 lg:grid-cols-4 lg:px-16">
          {[
            ["6", text.statNetworks],
            ["3", text.statSources],
            ["2", text.statLanguages],
            ["8", text.statModules],
          ].map(([value, label]) => (
            <div key={label}>
              <p className="text-4xl font-semibold tracking-[-0.04em] text-[#d9eadf]">{value}</p>
              <p className="mt-2 max-w-[12rem] text-sm leading-6 text-[#8fa098]">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#dce8df] text-[#102019]">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 sm:px-10 lg:grid-cols-3 lg:px-16 lg:py-28">
          {[
            [ShieldCheck, text.sources, text.sourceCopy],
            [Radar, text.monitoring, text.monitoringCopy],
            [LockKeyhole, text.escrow, text.escrowCopy],
          ].map(([Icon, title, description]) => {
            const FeatureIcon = Icon as typeof ShieldCheck
            return (
              <article key={String(title)} className="max-w-sm">
                <FeatureIcon className="h-7 w-7 text-[#466a55]" strokeWidth={1.5} />
                <h2 className="mt-8 text-2xl font-semibold tracking-[-0.03em]">{String(title)}</h2>
                <p className="mt-4 leading-7 text-[#496056]">{String(description)}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className="bg-[#102019] px-5 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">{text.evidence}</h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#a9b9af]">{text.evidenceCopy}</p>
          </div>
          <Link href={isAuthenticated ? "/dashboard" : "/login"} className="flex items-center gap-3 text-lg font-semibold text-[#d9eadf] transition-colors hover:text-white">
            {text.dashboard}
            <ArrowUpRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      <footer className="bg-[#07110d] px-5 py-8 text-sm text-[#82958a] sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} UAE7Guard</span>
          <span>{text.privacy}</span>
        </div>
      </footer>
    </main>
  )
}
