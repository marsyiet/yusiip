
import React from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import type { Thematic } from '@/lib/strapi'
import type { UneItem } from './une'
import { Separator } from '../ui/separator'

interface SubFeatureProps {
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

const SubFeature = ({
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

        <div className='grid gap-8 md:grid-cols-2'>
          {/* PREMIERE ACTU : image en haut, contenu en bas */}
          <div className='flex flex-col gap-4'>
            <Link href={first.href}>
              <img
                src={first.image}
                alt={first.title}
                className='aspect-[4/3] w-full object-cover'
              />
            </Link>

            <Tags subTheme={first.subTheme} />

            <h3>
              <Link href={first.href} className='hover:underline'>
                {first.title}
              </Link>
            </h3>
          </div>

          {/* AUTRES ACTUS : liste verticale, image à gauche */}
          <div className='flex flex-col gap-6'>
            {rest.map((item, i) => (
              <React.Fragment key={item.id}>
                <Separator />

                <div className='flex gap-4'>
                  <Link href={item.href} className='w-32 shrink-0 sm:w-40'>
                    <img
                      src={item.image}
                      alt={item.title}
                      className='aspect-[4/3] w-full object-cover'
                    />
                  </Link>

                  <div className='flex flex-col gap-2'>
                    <Tags subTheme={item.subTheme} />
                    <h4>
                      <Link href={item.href} className='hover:underline'>
                        {item.title}
                      </Link>
                    </h4>
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>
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

export default SubFeature
