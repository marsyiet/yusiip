"use client"

import React, { useEffect, useRef, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Link, useRouter } from '@/i18n/navigation'
import { Search, ChevronDown, Menu, X } from 'lucide-react'
import gsap from 'gsap'
import MaxWidthWrapper from './max-width-wrapper'
import LanguageSwitcher from './language-switcher'
import { Links } from '@/data/navbar'
import { Button, buttonVariants } from '../ui/button'
import type { Thematic } from '@/lib/strapi'

interface NavbarProps {
  thematics?: Thematic[]
}

const extraLinks: {
  label: { fr: string; en: string }
  href: string
  external?: boolean
}[] = [
    { label: { fr: 'Données', en: 'Data' }, href: '/donnees' },
    { label: { fr: 'Chiffres clés', en: 'Key figures' }, href: '/chiffres-cles' },
    { label: { fr: 'Acteurs', en: 'Stakeholders' }, href: '/acteurs' },
    { label: { fr: 'Contact', en: 'Contact' }, href: '/contact' },
    { label: { fr: 'Archives', en: 'Archives' }, href: 'https://archives.yusiip.cm/', external: true },
  ]

const thematicHref = (documentId: string) => `/actualites?thematique=${documentId}`
const subThemeHref = (documentId: string) => `/actualites?sous-theme=${documentId}`

interface SearchFormProps {
  placeholder: string
  inputClassName: string
  iconSize: number
  onSearch: (query: string) => void
}

const SearchForm = ({ placeholder, inputClassName, iconSize, onSearch }: SearchFormProps) => {
  const [value, setValue] = useState('')

  return (
    <form
      role='search'
      className='relative'
      onSubmit={(e) => {
        e.preventDefault()
        const query = value.trim()
        if (!query) return
        onSearch(query)
      }}
    >
      <button
        type='submit'
        aria-label={placeholder}
        className='absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground'
      >
        <Search size={iconSize} />
      </button>
      <input
        type='search'
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className={inputClassName}
      />
    </form>
  )
}

const Navbar = ({ thematics = [] }: NavbarProps) => {
  const t = useTranslations('Navbar')
  const locale = useLocale() as 'fr' | 'en'
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const [openThematic, setOpenThematic] = useState<string | null>(null)

  // activeThematic : ouvert ou non (clic). renderedId : reste affiche le temps de l'animation de sortie.
  const [activeThematic, setActiveThematic] = useState<string | null>(null)
  const [renderedId, setRenderedId] = useState<string | null>(null)

  const containerRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const panelOpen = useRef(false)

  const rendered = thematics.find((th) => th.documentId === renderedId)
  const renderedSubThemes = rendered?.sub_themes ?? []

  const toggleThematic = (documentId: string) =>
    setActiveThematic((current) => (current === documentId ? null : documentId))

  const handleSearch = (query: string) => {
    setActiveThematic(null)
    setMobileOpen(false)
    router.push(`/actualites?q=${encodeURIComponent(query)}`)
  }

  // Ouverture : on monte le panneau. Fermeture : animation de sortie puis demontage.
  useEffect(() => {
    if (activeThematic) {
      setRenderedId(activeThematic)
      return
    }

    const panel = panelRef.current
    if (!panel) return

    panelOpen.current = false
    gsap.killTweensOf(panel)
    gsap.to(panel, {
      opacity: 0,
      y: -12,
      clipPath: 'inset(0 0 100% 0)',
      duration: 0.25,
      ease: 'power2.in',
      onComplete: () => setRenderedId(null),
    })
  }, [activeThematic])

  // Entree : le panneau se deplie, puis les sous-themes apparaissent en cascade.
  useEffect(() => {
    const panel = panelRef.current
    if (!panel || !activeThematic) return

    if (!panelOpen.current) {
      gsap.killTweensOf(panel)
      gsap.fromTo(
        panel,
        { opacity: 0, y: -12, clipPath: 'inset(0 0 100% 0)' },
        {
          opacity: 1,
          y: 0,
          clipPath: 'inset(0 0 0% 0)',
          duration: 0.35,
          ease: 'power2.out',
        }
      )
      panelOpen.current = true
    }

    gsap.fromTo(
      panel.querySelectorAll('[data-sub]'),
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.3, stagger: 0.04, ease: 'power2.out', overwrite: true }
    )
  }, [renderedId, activeThematic])

  // Fermeture au clic en dehors et avec Echap.
  useEffect(() => {
    if (!activeThematic) return

    const onMouseDown = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setActiveThematic(null)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveThematic(null)
    }

    document.addEventListener('mousedown', onMouseDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onMouseDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [activeThematic])

  return (
    <nav className="sticky top-0 z-100">
      {/* BARRE DU HAUT */}
      <div id='info-bar' className='dark bg-slate-800 border-b border-border text-foreground'>
        <MaxWidthWrapper className='flex h-12 items-center justify-between gap-5'>

          {/* MENUS DESKTOP */}
          <div className='hidden h-full items-center gap-7 lg:flex'>
            {Links.map((link) => (
              <div key={link.fr} className='group relative flex h-full items-center'>
                <span className='flex cursor-pointer items-center gap-1 text-xs font-medium text-foreground transition-colors hover:text-primary'>
                  {link[locale]}
                  {link.children && link.children.length > 0 && (
                    <ChevronDown size={13} className='text-muted-foreground transition-transform group-hover:rotate-180' />
                  )}
                </span>

                {link.children && link.children.length > 0 && (
                  <div className='invisible absolute left-0 top-full z-50 min-w-60 border border-border bg-background py-1 opacity-0 transition-all group-hover:visible group-hover:opacity-100'>
                    {link.children.map((child) => (
                      <Link
                        key={child.fr}
                        href={child.href}
                        className='block px-3 py-2 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground'
                      >
                        {child[locale]}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* ACTIONS DESKTOP */}
          <div className='ml-auto hidden items-center gap-4 lg:flex'>
            <SearchForm
              placeholder={t('search')}
              iconSize={14}
              inputClassName='h-8 w-40 border border-border bg-transparent pl-9 pr-3 text-xs text-foreground outline-none placeholder:text-muted-foreground focus:border-primary md:w-48'
              onSearch={handleSearch}
            />

            <LanguageSwitcher />

            <Link
              href="/#"
              className={`${buttonVariants({ variant: 'outline', size: 'sm' })} border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted`}
            >
              {t('login')}
            </Link>
          </div>

          {/* ACTIONS MOBILE */}
          <div className='ml-auto flex items-center gap-4 lg:hidden'>
            <LanguageSwitcher />

            <button
              type='button'
              onClick={() => setMobileOpen(!mobileOpen)}
              className='flex items-center justify-center text-foreground'
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </MaxWidthWrapper>

        {/* MOBILE MENU */}
        {mobileOpen && (
          <div className='border-t border-border bg-background lg:hidden'>
            <MaxWidthWrapper className='py-4'>

              {/* RECHERCHE */}
              <div className='mb-4'>
                <SearchForm
                  placeholder={t('search')}
                  iconSize={15}
                  inputClassName='h-9 w-full border border-border bg-transparent pl-9 pr-3 text-xs text-foreground outline-none placeholder:text-muted-foreground focus:border-primary'
                  onSearch={handleSearch}
                />
              </div>

              {/* MENUS */}
              <div className='flex flex-col'>
                {Links.map((link) => (
                  <div key={link.fr} className='border-b border-border last:border-0'>
                    <div className='py-3 text-xs font-medium text-foreground'>
                      {link[locale]}
                    </div>

                    {link.children && link.children.length > 0 && (
                      <div className='flex flex-col pb-3 pl-3'>
                        {link.children.map((child) => (
                          <Link
                            key={child.fr}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className='py-2 text-xs text-muted-foreground transition-colors hover:text-foreground'
                          >
                            {child[locale]}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* CONNEXION MOBILE */}
              <Link
                href='/login'
                onClick={() => setMobileOpen(false)}
                className='mt-4 flex items-center justify-center border border-border px-3 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted'
              >
                {t('login')}
              </Link>

            </MaxWidthWrapper>
          </div>
        )}
      </div>

      {/* BARRE DE NAVIGATION */}
      <div id='nav-bar' className='border-b border-border bg-background'>
        <MaxWidthWrapper className='flex h-16 items-center justify-between gap-8'>
          <Link href='/' className='shrink-0 text-lg font-bold text-foreground'>
            <img src='/logos/yusiip.webp' alt='YUSIIP' className='h-12 w-auto sm:h-14' />
          </Link>

          {/* THEMATIQUES DESKTOP */}
          <div className='hidden h-16 min-w-0 lg:block'>
            <div ref={containerRef} className='relative h-full'>
              {/* LISTE SCROLLABLE (scrollbar masquee) */}
              <div className='flex h-full items-center gap-10 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
                {thematics.map((thematic) => {
                  const subThemes = thematic.sub_themes ?? []
                  const isActive = activeThematic === thematic.documentId
                  const itemClass = `relative flex h-full items-center gap-1.5 whitespace-nowrap text-base text-foreground transition-colors hover:text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:origin-left after:bg-brand after:transition-transform after:duration-300 hover:after:scale-x-100 ${isActive ? 'after:scale-x-100' : 'after:scale-x-0'}`

                  return (
                    <div key={thematic.documentId} className='flex h-full shrink-0 items-center'>
                      {subThemes.length > 0 ? (
                        <button
                          type='button'
                          onClick={() => toggleThematic(thematic.documentId)}
                          aria-expanded={isActive}
                          className={itemClass}
                        >
                          {thematic.title}
                          <ChevronDown
                            size={16}
                            className={`text-muted-foreground transition-transform ${isActive ? 'rotate-180' : ''}`}
                          />
                        </button>
                      ) : (
                        <Link
                          href={thematicHref(thematic.documentId)}
                          onClick={() => setActiveThematic(null)}
                          className={itemClass}
                        >
                          {thematic.title}
                        </Link>
                      )}
                    </div>
                  )
                })}

                {/* LIENS SUIVANTS */}
                {extraLinks.map((link) => (
                  <div key={link.href} className='flex h-full shrink-0 items-center'>
                    <Link
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      onClick={() => setActiveThematic(null)}
                      className='relative flex h-full items-center whitespace-nowrap text-base text-foreground transition-colors hover:text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 hover:after:scale-x-100'
                    >
                      {link.label[locale]}
                    </Link>
                  </div>
                ))}
              </div>

              {/* SOUS MENU (hors du conteneur scrollable pour ne pas etre coupe) */}
              {rendered && (
                <div
                  ref={panelRef}
                  className='dark absolute inset-x-0 top-full z-50 pb-10 bg-slate-800 text-foreground'
                >
                  <div className='grid grid-cols-2 content-start gap-x-8 px-6 py-4 xl:grid-cols-4'>
                    <Link
                      data-sub
                      href={thematicHref(rendered.documentId)}
                      onClick={() => setActiveThematic(null)}
                      className='border-b border-foreground/20 py-4 text-base font-medium text-foreground transition-colors hover:text-brand'
                    >
                      {t('seeAll', { name: rendered.title })}
                    </Link>

                    {renderedSubThemes.map((sub) => (
                      <Link
                        key={sub.documentId}
                        data-sub
                        href={subThemeHref(sub.documentId)}
                        onClick={() => setActiveThematic(null)}
                        className='border-b border-foreground/20 py-4 text-base text-muted-foreground transition-colors hover:text-foreground'
                      >
                        {sub.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className='flex shrink-0 items-center gap-3'>
            <Button className='bg-brand-secondary font-bold cursor-pointer'>
              {t('follow')}
            </Button>

            <button
              type='button'
              onClick={() => setNavOpen(!navOpen)}
              className='flex items-center justify-center text-foreground lg:hidden'
              aria-label={navOpen ? 'Fermer les thématiques' : 'Ouvrir les thématiques'}
              aria-expanded={navOpen}
            >
              {navOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </MaxWidthWrapper>

        {/* THEMATIQUES MOBILE */}
        {navOpen && (
          <div className='max-h-[70vh] overflow-y-auto border-t border-border bg-background lg:hidden'>
            <MaxWidthWrapper className='py-2'>
              {thematics.map((thematic) => {
                const subThemes = thematic.sub_themes ?? []
                const isOpen = openThematic === thematic.documentId
                return (
                  <div key={thematic.documentId} className='border-b border-border'>
                    <div className='flex items-center justify-between'>
                      <Link
                        href={thematicHref(thematic.documentId)}
                        onClick={() => setNavOpen(false)}
                        className='flex-1 py-4 text-base text-foreground'
                      >
                        {thematic.title}
                      </Link>

                      {subThemes.length > 0 && (
                        <button
                          type='button'
                          onClick={() => setOpenThematic(isOpen ? null : thematic.documentId)}
                          className='p-3 text-muted-foreground'
                          aria-label={isOpen ? 'Replier' : 'Déplier'}
                          aria-expanded={isOpen}
                        >
                          <ChevronDown size={18} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                        </button>
                      )}
                    </div>

                    {isOpen && (
                      <div className='flex flex-col pb-3 pl-3'>
                        {subThemes.map((sub) => (
                          <Link
                            key={sub.documentId}
                            href={subThemeHref(sub.documentId)}
                            onClick={() => setNavOpen(false)}
                            className='py-3 text-sm text-muted-foreground transition-colors hover:text-foreground'
                          >
                            {sub.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}

              {/* LIENS SUIVANTS */}
              {extraLinks.map((link) => (
                <div key={link.href} className='border-b border-border last:border-0'>
                  <Link
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    onClick={() => setNavOpen(false)}
                    className='block py-4 text-base text-foreground'
                  >
                    {link.label[locale]}
                  </Link>
                </div>
              ))}
            </MaxWidthWrapper>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar