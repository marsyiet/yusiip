import React from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PaginationProps {
  page: number
  pageCount: number
  basePath: string
  params?: Record<string, string>
}

// 1 ... page-1 page page+1 ... dernière
const pagesToShow = (page: number, pageCount: number) => {
  const wanted = new Set([1, pageCount, page - 1, page, page + 1])
  const sorted = [...wanted]
    .filter((p) => p >= 1 && p <= pageCount)
    .sort((a, b) => a - b)

  const result: (number | 'gap')[] = []
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) result.push('gap')
    result.push(p)
  })
  return result
}

const Pagination = ({ page, pageCount, basePath, params = {} }: PaginationProps) => {
  const t = useTranslations('Pagination')

  if (pageCount <= 1) return null

  const hrefFor = (p: number) => {
    const search = new URLSearchParams(params)
    if (p > 1) search.set('page', String(p))
    const qs = search.toString()
    return qs ? `${basePath}?${qs}` : basePath
  }

  const base = 'flex size-10 items-center justify-center border border-border text-sm transition-colors'

  return (
    <nav className='flex flex-wrap items-center justify-center gap-2 pt-10'>
      {page > 1 && (
        <Link
          href={hrefFor(page - 1)}
          className={`${base} hover:bg-muted`}
          aria-label={t('previous')}
        >
          <ChevronLeft size={16} />
        </Link>
      )}

      {pagesToShow(page, pageCount).map((p, i) =>
        p === 'gap' ? (
          <span key={`gap-${i}`} className='px-1 text-muted-foreground'>
            ...
          </span>
        ) : (
          <Link
            key={p}
            href={hrefFor(p)}
            aria-current={p === page ? 'page' : undefined}
            className={`${base} ${
              p === page ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
            }`}
          >
            {p}
          </Link>
        )
      )}

      {page < pageCount && (
        <Link
          href={hrefFor(page + 1)}
          className={`${base} hover:bg-muted`}
          aria-label={t('next')}
        >
          <ChevronRight size={16} />
        </Link>
      )}
    </nav>
  )
}

export default Pagination