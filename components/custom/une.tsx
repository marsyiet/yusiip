import React from 'react'
import Link from 'next/link'
import { Separator } from '../ui/separator'
import { useTranslations } from 'next-intl'

export interface UneItem {
  id: string | number
  title: string
  image: string
  thematic: string
  subTheme: string
  href: string
}

interface UneProps {
  className?: string
  items?: UneItem[]
}

const Tags = ({ thematic, subTheme }: { thematic: string; subTheme: string }) => (
  <div className='flex items-center gap-2'>
    <span className='dark bg-background/80 text-foreground px-2 py-1 text-sm'>
      {thematic}
    </span>
    <span className='text-sm text-muted-foreground'>{subTheme}</span>
  </div>
)

const Une = ({ className, items = [] }: UneProps) => {
  const [first, ...others] = items
  const rest = others.slice(0, 14)
  const t = useTranslations('Une')

  return (
    <div className={`${className ?? ''}`}>
      <Separator className='data-[orientation=horizontal]:h-0.5 bg-primary mt-10' />
      <div className='pb-10 pt-2 flex flex-col gap-5'>
        <h3 className='font-display uppercase'>{t('une')}</h3>

        {/* PREMIERE UNE : image a gauche, titre a droite */}
        {first && (
          <div className='grid items-start gap-8 md:grid-cols-2 pb-12'>
            <Link href={first.href}>
              <img
                src={first.image}
                alt={first.title}
                className='aspect-[4/3] w-full object-cover'
              />
            </Link>
            <div className='flex flex-col gap-4'>
              <Tags thematic={first.thematic} subTheme={first.subTheme} />
              <h3>
                <Link href={first.href} className='hover:underline'>
                  {first.title}
                </Link>
              </h3>
            </div>
          </div>
        )}

        {/* AUTRES UNES : grille de 2, image en haut, titre en bas */}
        {rest.length > 0 && (
          <div className='grid gap-x-8 gap-y-12 sm:grid-cols-2'>
            {rest.map((item) => (
              <div
                key={item.id}
                className='flex flex-col gap-4 border-t border-border pt-6'
              >
                <Link href={item.href}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className='aspect-[6/4] w-full object-cover'
                  />
                </Link>
                <Tags thematic={item.thematic} subTheme={item.subTheme} />
                <h4>
                  <Link href={item.href} className='hover:underline'>
                    {item.title}
                  </Link>
                </h4>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Une