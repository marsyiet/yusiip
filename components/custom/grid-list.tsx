import React from 'react'
import Link from 'next/link'
import { Separator } from '../ui/separator'
import type { UneItem } from './une'

interface GridListProps {
  className?: string
  title?: string
  items?: UneItem[]
  limit?: number
  href?: string
  linkLabel?: string
}

const Tags = ({ thematic, subTheme }: { thematic: string; subTheme: string }) => (
  <div className='flex flex-wrap items-center gap-2'>
    {thematic && (
      <span className='dark bg-background/80 px-2 py-1 text-xs font-medium text-foreground'>
        {thematic}
      </span>
    )}
    {subTheme && (
      <span className='text-xs text-muted-foreground'>{subTheme}</span>
    )}
  </div>
)

const GridList = ({
  className,
  title,
  items = [],
  limit = 6,
  href,
  linkLabel,
}: GridListProps) => {
  if (items.length === 0) return null

  return (
    <div className={`${className ?? ''}`}>
      <div className='flex flex-col gap-2'>
        {title && (
          <>
            <Separator className='data-[orientation=horizontal]:h-0.5 bg-primary' />
            <h3 className='pb-5 font-display uppercase'>{title}</h3>
          </>
        )}

        <div className='grid gap-x-8 gap-y-8 sm:grid-cols-2'>
          {items.slice(0, limit).map((item) => (
            <div
              key={item.id}
              className='flex items-stretch gap-4 border-t border-border pt-6'
            >
              {/* TEXTE A GAUCHE : tags en haut, titre en bas */}
              <div className='flex min-w-0 flex-1 flex-col justify-start gap-4'>
                <Tags thematic={item.thematic} subTheme={item.subTheme} />
                <h4>
                  <Link href={item.href} className='hover:underline'>
                    {item.title}
                  </Link>
                </h4>
              </div>

              {/* IMAGE A DROITE */}
              <Link href={item.href} className='w-32 shrink-0 sm:w-36 lg:w-40'>
                <img
                  src={item.image}
                  alt={item.title}
                  className='aspect-[5/3] w-full object-cover'
                />
              </Link>
            </div>
          ))}
        </div>

        {href && linkLabel && (
          <div className='pt-5 text-center'>
            <Link
              href={href}
              className='font-semibold text-brand text-sm hover:underline'
            >
              {linkLabel}
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default GridList