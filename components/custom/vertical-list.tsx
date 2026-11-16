import React from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { Separator } from '../ui/separator'
import { blocksExcerpt, mediaUrl, type Problem } from '@/lib/strapi'

interface VerticalListProps {
    className?: string
    problems?: Problem[]
}

const VerticalList = ({ className, problems = [] }: VerticalListProps) => {
    const t = useTranslations('VerticalList')

    if (problems.length === 0) return null

    return (
        <div className={`flex flex-col gap-5 ${className ?? ''}`}>
            <h3 className='font-display uppercase'>{t('title')}</h3>

            {problems.map((problem, i) => {
                const href = `/problemes/${problem.documentId}`
                const image =
                    mediaUrl(problem.images?.[0]?.url) ?? '/images/une-vue-de-yaounde.jpg'
                const excerpt = blocksExcerpt(problem.content)

                return (
                    <React.Fragment key={problem.documentId}>
                        {i > 0 && <Separator />}

                        {problem.thematic?.title && (
                            <div className='mb-1 text-sm text-muted-foreground'>
                                {problem.thematic.title}
                            </div>
                        )}
                        <div className='flow-root'>
                            <Link href={href} className='float-left mb-2 mr-4 w-28 sm:w-24'>
                                <img
                                    src={image}
                                    alt={problem.title}
                                    className='aspect-[5/3] w-full object-cover'
                                />
                            </Link>

                            <h5>
                                <Link href={href} className='hover:underline'>
                                    {problem.title}
                                </Link>
                            </h5>
                        </div>
                    </React.Fragment>
                )
            })}

            <div className='pt-2 text-center'>
                <Link
                    href='/problemes'
                    className='font-semibold text-brand text-sm hover:underline'
                >
                    {t('seeAll')}
                </Link>
            </div>
        </div>
    )
}

export default VerticalList