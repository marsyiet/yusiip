import React from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import type { Thematic } from '@/lib/strapi'
import type { UneItem } from './une'
import { Separator } from '../ui/separator'

interface ThematicListProps {
  className?: string
  thematic: Pick<Thematic, 'title' | 'documentId'>
  items?: UneItem[]
  filterParam?: 'thematique' | 'sous-theme'
  showLink?: boolean
}

const Tags = ({ thematic, subTheme }: { thematic: string; subTheme: string }) => (
  <div className='flex items-center gap-2'>
    <span className='text-sm text-muted-foreground'>{subTheme}</span>
  </div>
)

const ThematicList = ({
  className,
  thematic,
  items = [],
  filterParam = 'thematique',
  showLink = true,
}: ThematicListProps) => {
  const t = useTranslations('ThematicList')

  if (items.length === 0) return null

  return (
    <div className={`${className ?? ''}`}>
      <div className='flex flex-col gap-2'>
        <Separator className='data-[orientation=horizontal]:h-0.5 bg-primary' />
        <h3 className='pb-5 font-display uppercase'>{thematic.title}</h3>

        <div className='grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4'>
          {items.map((item) => (
            <div key={item.id} className='flex flex-col gap-4'>
              <Link href={item.href}>
                <img
                  src={item.image}
                  alt={item.title}
                  className='aspect-6/4 w-full object-cover'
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

        {showLink && (
          <div className='text-center pt-5'>
            <Link
              href={`/actualites?${filterParam}=${thematic.documentId}`}
              className='font-semibold text-brand text-sm hover:underline'
            >
              {t('seeAll', { thematic: thematic.title })}
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default ThematicList