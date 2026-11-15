
"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Check, ChevronDown, Globe } from "lucide-react"
import { cn } from "@/lib/utils"

const LOCALES = [
    { code: "fr", label: "Français" },
    { code: "en", label: "English" },
] as const

type Locale = (typeof LOCALES)[number]["code"]

const isLocale = (value: string): value is Locale =>
    LOCALES.some((l) => l.code === value)

type LanguageSwitcherProps = {
    className?: string
}

const LanguageSwitcher = ({ className }: LanguageSwitcherProps) => {
    const pathname = usePathname()
    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)

    const segments = pathname.split("/")
    const hasLocale = isLocale(segments[1] ?? "")
    const current: Locale = hasLocale ? (segments[1] as Locale) : "fr"

    const rest = (hasLocale ? segments.slice(2) : segments.slice(1)).filter(Boolean)
    const hrefFor = (code: Locale) =>
        `/${code}${rest.length ? `/${rest.join("/")}` : ""}`

    useEffect(() => {
        setOpen(false)
    }, [pathname])

    useEffect(() => {
        if (!open) return

        const onMouseDown = (e: MouseEvent) => {
            if (!ref.current?.contains(e.target as Node)) setOpen(false)
        }

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false)
        }

        document.addEventListener("mousedown", onMouseDown)
        document.addEventListener("keydown", onKeyDown)

        return () => {
            document.removeEventListener("mousedown", onMouseDown)
            document.removeEventListener("keydown", onKeyDown)
        }
    }, [open])

    return (
        <div ref={ref} className={cn("relative dark", className)}>
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-label="Langue"
                className="inline-flex h-8 cursor-pointer items-center gap-1.5 text-xs font-medium text-foreground transition-colors hover:text-primary"
            >
                <Globe size={14} className="text-muted-foreground" />
                {current.toUpperCase()}
                <ChevronDown
                    size={12}
                    className={cn(
                        "text-muted-foreground transition-transform duration-200",
                        open && "rotate-180"
                    )}
                />
            </button>

            <div
                className={cn(
                    "absolute right-0 top-full z-50 mt-2 min-w-40 border border-border bg-background p-1 shadow-lg transition-all duration-150",
                    open
                        ? "visible translate-y-0 opacity-100"
                        : "invisible -translate-y-1 opacity-0"
                )}
            >
                {LOCALES.map(({ code, label }) => (
                    <Link
                        key={code}
                        href={hrefFor(code)}
                        hrefLang={code}
                        onClick={() => setOpen(false)}
                        aria-current={current === code ? "page" : undefined}
                        className={cn(
                            "flex items-center justify-between gap-4 px-3 py-2 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                            current === code && "font-semibold text-foreground"
                        )}
                    >
                        {label}
                        {current === code && (
                            <Check size={13} className="text-primary" />
                        )}
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default LanguageSwitcher
