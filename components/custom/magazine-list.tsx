import React from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { Separator } from '../ui/separator'

export interface MagazineItem {
    id: string | number
    title: string
    image: string
    href: string
}

interface MagazineListProps {
    className?: string
    items?: MagazineItem[]
    href?: string
}

const MagazineList = ({
    className,
    items = [],
    href = '/magazines',
}: MagazineListProps) => {
    const t = useTranslations('MagazineList')

    if (items.length === 0) return null

    return (
        <div className={`${className ?? ''}`}>
            <div className='flex flex-col gap-2'>
                <Separator className='data-[orientation=horizontal]:h-0.5 bg-primary' />
                <h3 className='pb-5 font-display uppercase text-neutral-700'>
                    {t.rich('title', {
                        accent: (chunks) => (
                            <span className='font-display text-brand'>{chunks}</span>
                        ),
                    })}
                </h3>

                <div className='grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4'>
                    {items.map((item) => (
                        <div key={item.id} className='flex flex-col gap-4'>
                            <Link href={item.href}>
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className='aspect-[4/3] w-full object-cover object-top border'
                                />
                            </Link>
                            <h4>
                                <Link href={item.href} className='hover:underline'>
                                    {item.title}
                                </Link>
                            </h4>
                        </div>
                    ))}
                </div>

                <div className='pt-5 text-center'>
                    <Link
                        href={href}
                        className='font-semibold text-brand text-sm hover:underline'
                    >
                        {t('seeAll')}
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default MagazineList