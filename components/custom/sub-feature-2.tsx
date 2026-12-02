import React from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import type { Thematic } from '@/lib/strapi'
import type { UneItem } from './une'
import { Separator } from '../ui/separator'
import Tags from './tags'

interface SubFeatureProps {
  className?: string
  thematic: Pick<Thematic, 'title' | 'documentId'>
  items?: UneItem[]
  filterParam?: 'thematique' | 'sous-theme'
}

const SubFeature2 = ({
  className,
  thematic,
  items = [],
  filterParam = 'thematique',
}: SubFeatureProps) => {
  const t = useTranslations('ThematicList')
  const [first, ...rest] = items

  if (!first) return null

  return (
    <div className={className ?? ''}>
      <div className='flex flex-col gap-2'>
        <Separator className='data-[orientation=horizontal]:h-0.5 bg-primary' />
        <h3 className='pb-5 font-display uppercase'>{thematic.title}</h3>

        <div className='flex flex-col gap-8'>
          {/* PREMIERE ACTU : image à gauche, texte à droite */}
          <div className='grid gap-6 md:grid-cols-2 '>
            <Link href={first.href}>
              <img
                src={first.image}
                alt={first.title}
                className='aspect-[4/3] w-full object-cover'
              />
            </Link>

            <div className='flex flex-col gap-4'>
              <Tags subTheme={first.subTheme} interview={first.interview} />
              <h3>
                <Link href={first.href} className='hover:underline'>
                  {first.title}
                </Link>
              </h3>
            </div>
          </div>

          {/* AUTRES ACTUS : grille de deux, image en haut, texte en bas */}
          {rest.length > 0 && (
            <>
              <Separator />
              <div className='grid gap-8 sm:grid-cols-3'>
                {rest.map((item) => (
                  <div key={item.id} className='flex flex-col gap-4'>
                    <Link href={item.href}>
                      <img
                        src={item.image}
                        alt={item.title}
                        className='aspect-[5/3] w-full object-cover'
                      />
                    </Link>

                    <Tags subTheme={item.subTheme} interview={item.interview} />

                    <h4>
                      <Link href={item.href} className='hover:underline'>
                        {item.title}
                      </Link>
                    </h4>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <div className='pt-5 text-center'>
          <Link
            href={`/actualites?${filterParam}=${thematic.documentId}`}
            className='font-semibold text-brand text-sm hover:underline'
          >
            {t('seeAll', { thematic: thematic.title })}
          </Link>
        </div>
      </div>
    </div>
  )
}

export default SubFeature2