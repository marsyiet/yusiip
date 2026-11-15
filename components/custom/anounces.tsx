import React from 'react'
import { useTranslations } from 'next-intl'
import { Separator } from '../ui/separator'
import { cn } from '@/lib/utils'

const Anounces = ({ className }: { className?: string }) => {
    const t = useTranslations('Anounces')

    return (
        <div className={cn('py-10 flex flex-col gap-8', className)}>
            <Separator className='data-[orientation=horizontal]:h-0.5 bg-primary' />
            <div className='flex items-center gap-2'>
                <div className='bg-brand w-4 h-4 rounded-full animate-pulse'></div>
                <h3>{t('title')}</h3>
            </div>
            
            <div className="space-y-5">
                <h5>
                    {t('callTitle')}
                </h5>
                <div>
                    <img src="/images/a propos2.png" alt="" className='w-full' />
                </div>
                <p className='text-sm text-muted-foreground'>
                    {t('callText')}
                </p>
                <a className="text-sm text-brand font-semibold hover:underline" href="/documents/Ayissi_Livre2_20072026.pdf" download>
                    {t('downloadSummary')}
                </a>
            </div>
            <Separator />
            <div className="space-y-5">
                <h5>
                    {t('congressTitle')}
                </h5>
                <div>
                    <img src="/images/polytech.avif" alt="" className='w-full' />
                </div>
                <a className="hover:underline">
                    <p className='cursor-pointer text-sm text-muted-foreground'>
                        {t('congressText')}
                    </p>
                </a>
            </div>
            <Separator />
            <div className="space-y-5">
                <h5>
                    {t('releaseTitle')}
                </h5>
                <div className='border border-border'>
                    <img src="/images/livre.jpg" alt="" className='w-full' />
                </div>
                <a className="text-sm text-brand font-semibold hover:underline" href="/documents/Ayissi_Livre2_20072026.pdf" download>
                    {t('downloadSummary')}
                </a>
            </div>
            <Separator />
            <div className="space-y-5">
                <h5>
                    {t('startTitle')}
                </h5>
                <div>
                    <img src="/images/une-vue-de-yaounde.jpg" alt="" className='w-full' />
                </div>
                <a>
                    <p className='text-sm text-muted-foreground'>
                        {t('startText')}
                    </p>
                </a>
            </div>
        </div >
    )
}

export default Anounces