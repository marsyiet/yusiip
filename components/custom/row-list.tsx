import React from 'react'
import Link from 'next/link'
import { Separator } from '../ui/separator'

export interface RowItem {
  id: string | number
  title: string
  image: string
  href: string
  thematic?: string
  subTheme?: string
  excerpt?: string
}

interface RowListProps {
  className?: string
  items?: RowItem[]
}

const RowList = ({ className, items = [] }: RowListProps) => {
  if (items.length === 0) return null

  return (
    <div className={`flex flex-col gap-6 ${className ?? ''}`}>
      {items.map((item, i) => (
        <React.Fragment key={item.id}>
          {i > 0 && <Separator />}

          <div className='flex flex-col gap-4 sm:flex-row sm:gap-6'>
            {/* IMAGE A GAUCHE */}
            <Link href={item.href} className='sm:w-56 sm:shrink-0 lg:w-64'>
              <img
                src={item.image}
                alt={item.title}
                className='aspect-[5/3] w-full object-cover'
              />
            </Link>

            {/* TEXTE A DROITE : tags, titre, 3 lignes de contenu */}
            <div className='flex min-w-0 flex-1 flex-col gap-3'>
              {(item.thematic || item.subTheme) && (
                <div className='flex flex-wrap items-center gap-2'>
                  {item.thematic && (
                    <span className='dark bg-background/80 px-2 py-1 text-xs font-medium text-foreground'>
                      {item.thematic}
                    </span>
                  )}
                  {item.subTheme && (
                    <span className='text-xs text-muted-foreground'>
                      {item.subTheme}
                    </span>
                  )}
                </div>
              )}

              <h4>
                <Link href={item.href} className='hover:underline'>
                  {item.title}
                </Link>
              </h4>

              {item.excerpt && (
                <p className='line-clamp-3 text-sm text-muted-foreground'>
                  {item.excerpt}
                </p>
              )}
            </div>
          </div>
        </React.Fragment>
      ))}
    </div>
  )
}

export default RowList