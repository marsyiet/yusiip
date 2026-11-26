import React from 'react'
import { useTranslations } from 'next-intl'
import { Separator } from '../ui/separator'
import { cn } from '@/lib/utils'

const Anounces = ({ className }: { className?: string }) => {
    const t = useTranslations('Anounces')

    return (
        <div>
            <Separator className='data-[orientation=horizontal]:h-0.5 bg-primary mt-10' />
            <div className={cn('pb-10 pt-2 flex flex-col gap-5', className)}>

                <div className='flex items-center gap-2'>
                    <div className='bg-brand w-4 h-4 animate-pulse'></div>
                    <h3 className='font-display uppercase'>{t('title')}</h3>
                </div>

                <div className="space-y-5">
                    <h4>
                        {t('callTitle')}
                    </h4>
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
                    <h4>
                        {t('congressTitle')}
                    </h4>
                    <div>
                        <img src="/images/polytech.avif" alt="" className='w-full' />
                    </div>
                    <a className="hover:underline" href="https://tic-ville.vercel.app" target="_blank">
                        <p className='cursor-pointer text-sm text-muted-foreground'>
                            {t('congressText')}
                        </p>
                    </a>
                </div>
                <Separator />
                <div className="space-y-5">
                    <h4>
                        {t('releaseTitle')}
                    </h4>
                    <div className='border border-border'>
                        <img src="/images/livre.jpg" alt="" className='w-full' />
                    </div>
                    <a className="text-sm text-brand font-semibold hover:underline" href="/documents/LivreDéveloppementetAménagementurbainsauCameroun2.pdf" download>
                        {t('downloadSummary')}
                    </a>
                </div>
                <Separator />
                <div className="space-y-5">
                    <h4>
                        {t('startTitle')}
                    </h4>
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
        </div>

    )
}

export default Anounces