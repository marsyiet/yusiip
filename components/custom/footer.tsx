import React from 'react'
import Link from 'next/link'
import { useLocale } from 'next-intl'
import MinWidthWrapper from './min-width-wrapper'
import VisitStats from './visit-stats'

type L = { fr: string; en: string }

const COUNTER_ID = '1532342680'

const about: { label: L; href: string; external?: boolean }[] = [
  { label: { fr: 'À propos', en: 'About' }, href: '/a-propos' },
  { label: { fr: 'Données', en: 'Data' }, href: '/donnees' },
  { label: { fr: 'Chiffres clés', en: 'Key figures' }, href: '/chiffres-cles' },
  { label: { fr: 'Acteurs', en: 'Stakeholders' }, href: '/acteurs' },
  { label: { fr: 'Contact', en: 'Contact' }, href: '/contact' },
  { label: { fr: 'Archives', en: 'Archives' }, href: 'https://archives.yusiip.cm/', external: true },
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
  { name: 'CFC', href: 'https://creditfoncier.cm/fr/' },
  { name: 'FEICOM', href: 'https://feicom.cm/' },
  { name: 'INS', href: 'https://www.ins.nat.tn/' },
  { name: 'MAETUR', href: 'https://www.maetur-cameroun.com/' },
  { name: 'MAGZI', href: 'https://magzicameroun.com/' },
  { name: 'SIC', href: 'https://sic.cm/' },
]

const collectivites = [
  { name: 'CUY', href: '#' },
  { name: 'CVUC', href: '#' },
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
  usefulLinks: { fr: 'Liens utiles', en: 'Useful links' },
  ministries: { fr: 'Ministères', en: 'Ministries' },
  agencies: { fr: 'Agences', en: 'Agencies' },
  councils: { fr: 'Collectivités', en: 'Local authorities' },
  stats: { fr: 'Statistiques', en: 'Statistics' },
  visitorsMap: { fr: 'Carte des visiteurs', en: 'Visitors map' },
  rights: { fr: 'Tous droits réservés.', en: 'All rights reserved.' },
  top: { fr: 'Haut de page', en: 'Back to top' },
}

const linkClass = 'text-sm text-slate-300 transition-colors hover:text-white'

const Heading = ({ children }: { children: React.ReactNode }) => (
  <div className='mb-5'>
    <h4 className='text-base font-semibold text-white'>{children}</h4>
    <span className='mt-2 block h-0.5 w-8 bg-brand' />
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

const Footer = () => {
  const locale = useLocale() as 'fr' | 'en'

  return (
    <footer className='border-t border-white/10 bg-slate-800 text-white'>
      <MinWidthWrapper>
        <div className='grid gap-10 py-12 lg:grid-cols-4'>

          {/* A PROPOS */}
          <div>
            <Heading>YUSIIP</Heading>
            <p className='mb-5 text-sm text-slate-300'>{text.description[locale]}</p>
            <ul className='flex flex-col gap-2'>
              {about.map((item) => (
                <li key={item.href}>
                  {item.external ? (
                    <a href={item.href} target='_blank' rel='noopener noreferrer' className={linkClass}>
                      {item.label[locale]}
                    </a>
                  ) : (
                    <Link href={item.href} className={linkClass}>
                      {item.label[locale]}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* LIENS UTILES */}
          <div className='lg:col-span-2'>
            <Heading>{text.usefulLinks[locale]}</Heading>
            <div className='grid grid-cols-2 gap-8 sm:grid-cols-3'>
              <div>
                <h5 className='mb-3 text-sm font-medium text-white'>{text.ministries[locale]}</h5>
                <LinkList items={ministeres} />
              </div>
              <div>
                <h5 className='mb-3 text-sm font-medium text-white'>{text.agencies[locale]}</h5>
                <LinkList items={agences} />
              </div>
              <div className='col-span-2 sm:col-span-1'>
                <h5 className='mb-3 text-sm font-medium text-white'>{text.councils[locale]}</h5>
                <LinkList items={collectivites} />
              </div>
            </div>
          </div>

          {/* STATISTIQUES */}
          <div>
            <Heading>{text.stats[locale]}</Heading>
            <a
              href={`https://24counter.com/vmap/${COUNTER_ID}/`}
              target='_blank'
              rel='noopener noreferrer'
              className='mb-5 block'
            >
              <img
                src={`https://24counter.com/map/view.php?type=180&id=${COUNTER_ID}`}
                alt={text.visitorsMap[locale]}
                className='h-auto w-full max-w-[180px]'
              />
            </a>
            <div className='mt-6'>
              <VisitStats />
            </div>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className='flex flex-col items-center justify-between gap-3 border-t border-white/15 py-5 text-xs text-slate-300 sm:flex-row'>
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