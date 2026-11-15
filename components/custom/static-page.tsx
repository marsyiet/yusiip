import React from 'react'
import { getLocale } from 'next-intl/server'
import { getThematics } from '@/lib/strapi'
import Footer from './footer'
import MinWidthWrapper from './min-width-wrapper'
import Navbar from './navbar'

const StaticPage = async ({ children }: { children: React.ReactNode }) => {
  const locale = await getLocale()
  const { data: thematics } = await getThematics({
    locale,
    populate: ['sub_themes'],
  })

  return (
    <main className='relative'>
      <Navbar thematics={thematics} />
      <MinWidthWrapper className='flex flex-col gap-12 bg-background py-12'>
        {children}
      </MinWidthWrapper>
      <Footer />
    </main>
  )
}

export default StaticPage