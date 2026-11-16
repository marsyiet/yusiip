import React from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import type { Thematic } from '@/lib/strapi'
import type { UneItem } from './une'
import { Separator } from '../ui/separator'

interface ThematicFeatureProps {
  className?: string
  thematic: Pick<Thematic, 'title' | 'documentId'>
  items?: UneItem[]
  filterParam?: 'thematique' | 'sous-theme'
}

const Tags = ({ subTheme }: { subTheme: string }) => (
  <div className='flex items-center gap-2'>
    <span className='text-sm text-muted-foreground'>{subTheme}</span>
  </div>
)

const ThematicFeature = ({
  className,
  thematic,
  items = [],
  filterParam = 'thematique',
}: ThematicFeatureProps) => {
  const t = useTranslations('ThematicList')
  const [first, ...rest] = items

  if (!first) return null

  return (
    <div className={`${className ?? ''}`}>
      <div className='flex flex-col gap-2'>
        <Separator className='data-[orientation=horizontal]:h-0.5 bg-primary' />
        <h3 className='pb-5 font-display uppercase'>{thematic.title}</h3>

        <div className='flex flex-col gap-8'>
          {/* PREMIERE ACTU : image a gauche, titre a droite */}
          <div className='grid items-start gap-8 md:grid-cols-2'>
            <Link href={first.href}>
              <img
                src={first.image}
                alt={first.title}
                className='aspect-[4/3] w-full object-cover'
              />
            </Link>
            <div className='flex flex-col gap-4'>
              <Tags subTheme={first.subTheme} />
              <h3>
                <Link href={first.href} className='hover:underline'>
                  {first.title}
                </Link>
              </h3>
            </div>
          </div>

          {/* AUTRES ACTUS : grille de 2, image en haut, titre en bas */}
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
                      className='aspect-[5/3] w-full object-cover'
                    />
                  </Link>
                  <Tags subTheme={item.subTheme} />
                  <h4>
                    <Link href={item.href} className='hover:underline'>
                      {item.title}
                    </Link>
                  </h4>
                </div>
              ))}
            </div>
          )}

          <div className='text-center'>
            <Link
              href={`/actualites?${filterParam}=${thematic.documentId}`}
              className='font-semibold text-brand text-sm hover:underline'
            >
              {t('seeAll', { thematic: thematic.title })}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ThematicFeature