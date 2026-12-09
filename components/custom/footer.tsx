import React from 'react'
import { useLocale } from 'next-intl'
import { Link } from '@/i18n/navigation'
import MinWidthWrapper from './min-width-wrapper'
import VisitStats from './visit-stats'
import type { Thematic } from '@/lib/strapi'

type L = { fr: string; en: string }

const COUNTER_ID = '1532342680'

const about: { label: L; href: string; external?: boolean; thematic?: string }[] = [
  { label: { fr: 'À propos', en: 'About' }, href: '/a-propos' },
  { label: { fr: 'Données', en: 'Data' }, href: '/donnees' },
  { label: { fr: 'Chiffres clés', en: 'Key figures' }, href: '/chiffres-cles' },
  { label: { fr: 'Acteurs', en: 'Stakeholders' }, href: '/acteurs' },
  { label: { fr: 'Projets GY', en: 'Projects GY' }, href: '/projets' },
  { label: { fr: 'Urbanisme', en: 'Urbanism' }, href: '/actualites', thematic: 'urbanisme' },
  { label: { fr: 'Aménagement', en: 'Planning' }, href: '/actualites', thematic: 'amenagement' },
  { label: { fr: 'Environnement', en: 'Environment' }, href: '/actualites', thematic: 'environnement' },
  { label: { fr: 'Contact', en: 'Contact' }, href: '/contact' },
  { label: { fr: 'Archives', en: 'Archives' }, href: 'https://archives.yusiip.cm/', external: true },
]

const icommunautes: { label: L; href: string }[] = [
  { label: { fr: 'Décentralisation', en: 'Decentralization' }, href: '/decentralisation' },
  { label: { fr: 'Développement local', en: 'Local development' }, href: '/developpement-local' },
  { label: { fr: 'Finance locale', en: 'Local finance' }, href: '/finance-locale' },
  { label: { fr: 'Technologies', en: 'Technologies' }, href: '/technologies' },
  { label: { fr: 'TIC-VILLE', en: 'TIC-VILLE' }, href: 'https://tic-ville.vercel.app/' },
]

const ministeres = [
  { name: 'MINAT', href: 'https://minat.gov.cm/' },
  { name: 'MINDCAF', href: 'https://mindcaf.gov.cm/fr/' },
  { name: 'MINDDEVEL', href: 'https://www.minddevel.gov.cm/' },
  { name: 'MINEPAT', href: 'https://minepat.gov.cm/' },
  { name: 'MINHDU', href: 'https://www.minhdu.gov.cm/' },
  { name: 'MINEDUB', href: 'https://www.minedub.cm/' },
  { name: 'MINCOMMERCE', href: 'https://www.mincommerce.gov.cm/fr' },
  { name: 'MINEE', href: 'https://minee.cm/' },
  { name: 'MINESEC', href: 'https://www.minesec.gov.cm/' },
  { name: 'MINESUP', href: 'https://www.minesup.gov.cm/' },
  { name: 'MINEPDED', href: 'https://minepded.gov.cm/' },
  { name: 'MINFOPRA', href: 'https://www.minfopra.gov.cm/index.php/fr/' },
  { name: 'MINPMEESA', href: 'https://www.minpmeesa.cm/' },
  { name: 'MINSANTE', href: 'https://www.minsante.cm/' },
]

const agences = [
  { name: 'ARC', href: 'https://arc.cm/fr/' },
  { name: 'CFC', href: 'https://creditfoncier.cm/fr/' },
  { name: 'CVUC', href: 'https://cvuc-uccc.com/' },
  { name: 'FEICOM', href: 'https://feicom.cm/' },
  { name: 'INS', href: 'https://ins-cameroun.cm/' },
  { name: 'MAETUR', href: 'https://www.maetur-cameroun.com/' },
  { name: 'MAGZI', href: 'https://magzicameroun.com/' },
  { name: 'SIC', href: 'https://sic.cm/' },
]

const collectivites = [
  { name: 'CUY', href: 'https://yaounde.cm/' },
  { name: 'YDE I', href: '#' },
  { name: 'YDE II', href: '#' },
  { name: 'YDE III', href: '#' },
  { name: 'YDE IV', href: '#' },
  { name: 'YDE V', href: '#' },
  { name: 'YDE VI', href: '#' },
  { name: 'YDE VII', href: '#' },
  { name: 'LÉKIÉ', href: '#' },
  { name: 'MEFOU-ET-AFAMBA', href: '#' },
  { name: 'MEFOU-ET-AKONO', href: '#' },
]

const text = {
  description: {
    fr: 'Plateforme d\'Intégration et d\'Interopérabilité des Systèmes d\'information Urbains de Yaoundé.',
    en: 'Platform for the Integration and Interoperability of Yaoundé\'s Urban Information Systems.',
  },
  icommunautes: { fr: 'iCommunautés', en: 'iCommunities' },
  usefulLinks: { fr: 'Liens utiles', en: 'Useful links' },
  ministries: { fr: 'Ministères', en: 'Ministries' },
  agencies: { fr: 'Agences & Associations', en: 'Agencies & associations' },
  councils: { fr: 'Grand Yaoundé (GY)', en: 'Local authorities, Greater Yaoundé (GY)' },
  stats: { fr: 'Statistiques', en: 'Statistics' },
  visitorsMap: { fr: 'Carte des visiteurs', en: 'Visitors map' },
  rights: { fr: 'Tous droits réservés.', en: 'All rights reserved.' },
  top: { fr: 'Haut de page', en: 'Back to top' },
}

const linkClass = 'text-sm text-slate-300 transition-colors hover:text-white'

const normalize = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

const Heading = ({ children }: { children: React.ReactNode }) => (
  <div className='mb-5'>
    <h4 className='text-base font-semibold text-white'>{children}</h4>
    <span className='mt-2 block h-0.5 w-8 bg-brand' />
  </div>
)

const SubHeading = ({ children, accent }: { children: React.ReactNode; accent?: boolean }) => (
  <div className='mb-4'>
    <h5 className='text-sm font-medium text-white'>{children}</h5>
    {accent && <span className='mt-2 block h-0.5 w-8 bg-orange-500' />}
  </div>
)

const LinkList = ({ items }: { items: { name: string; href: string }[] }) => (
  <ul className='flex flex-col gap-2'>
    {items.map((item) => (
      <li key={item.name}>
        <a href={item.href} target='_blank' rel='noopener noreferrer' className={linkClass}>
          {item.name}
        </a>
      </li>
    ))}
  </ul>
)

interface FooterProps {
  thematics?: Thematic[]
}

const Footer = ({ thematics = [] }: FooterProps) => {
  const locale = useLocale() as 'fr' | 'en'

  const resolveHref = (item: { href: string; thematic?: string }) => {
    if (!item.thematic) return item.href
    const match = thematics.find((th) => normalize(th.title).includes(item.thematic as string))
    return match ? `/actualites?thematique=${match.documentId}` : item.href
  }

  return (
    <footer className='border-t border-white/10 bg-slate-800 text-white'>
      <MinWidthWrapper>
        <div className='grid gap-x-16 gap-y-12 py-12 lg:grid-cols-9 lg:gap-x-20'>

          {/* A PROPOS */}
          <div className='lg:col-span-3'>
            <Heading>YUSIIP</Heading>
            <p className='mb-6 text-sm text-slate-300'>{text.description[locale]}</p>

            <div className='grid grid-cols-2 gap-x-6 gap-y-8'>
              <ul className='flex flex-col gap-2'>
                {about.map((item) => (
                  <li key={item.label.fr}>
                    {item.external ? (
                      <a href={item.href} target='_blank' rel='noopener noreferrer' className={linkClass}>
                        {item.label[locale]}
                      </a>
                    ) : (
                      <Link href={resolveHref(item)} className={linkClass}>
                        {item.label[locale]}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>

              <div>
                <SubHeading accent>{text.icommunautes[locale]}</SubHeading>
                <ul className='flex flex-col gap-2'>
                  {icommunautes.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={linkClass}>
                        {item.label[locale]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* LIENS UTILES */}
          <div className='lg:col-span-4'>
            <Heading>{text.usefulLinks[locale]}</Heading>
            <div className='grid grid-cols-2 gap-x-2 gap-y-8 sm:grid-cols-3'>
              <div>
                <SubHeading>{text.ministries[locale]}</SubHeading>
                <LinkList items={ministeres} />
              </div>
              <div>
                <SubHeading>{text.agencies[locale]}</SubHeading>
                <LinkList items={agences} />
              </div>
              <div className='col-span-2 sm:col-span-1'>
                <SubHeading>{text.councils[locale]}</SubHeading>
                <LinkList items={collectivites} />
              </div>
            </div>
          </div>

          {/* STATISTIQUES */}
          <div className='lg:col-span-2'>
            <Heading>{text.stats[locale]}</Heading>
            <a
              href={`https://24counter.com/vmap/${COUNTER_ID}/`}
              target='_blank'
              rel='noopener noreferrer'
              className='mb-6 block'
            >
              <img
                src={`https://24counter.com/map/view.php?type=180&id=${COUNTER_ID}`}
                alt={text.visitorsMap[locale]}
                className='h-auto w-full max-w-[180px]'
              />
            </a>
            <VisitStats />
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className='flex flex-col items-center justify-between gap-3 border-t border-white/15 py-6 text-xs text-slate-300 sm:flex-row'>
          <p>
            © {new Date().getFullYear()} YUSIIP | {text.rights[locale]}
          </p>
          <a href='#' className='transition-colors hover:text-white'>
            {text.top[locale]}
          </a>
        </div>
      </MinWidthWrapper>
    </footer>
  )
}

export default Footer