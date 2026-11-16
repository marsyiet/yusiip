"use client"

import React, { useEffect, useRef, useState } from 'react'
import { useLocale } from 'next-intl'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import MinWidthWrapper from './min-width-wrapper'

const DURATION = 6000
const TICK = 50

const slides = [
  {
    image: '/images/slider-1.webp',
    title: {
      fr: 'YUSIIP, un terminal de données...',
      en: 'YUSIIP, a data terminal...',
    },
    text: {
      fr: '...pour votre plus grand besoin.',
      en: '...for your greatest needs.',
    },
  },
  {
    image: '/images/slider-2.webp',
    title: {
      fr: 'YUSIIP, un terminal de données...',
      en: 'YUSIIP, a data terminal...',
    },
    text: {
      fr: '...pour votre plus grand besoin.',
      en: '...for your greatest needs.',
    },
  },
  {
    image: '/images/slider-3.webp',
    title: {
      fr: 'Yaoundé, une ville capitale, une terre d\'opportunités !',
      en: 'Yaoundé, a capital city, a land of opportunities!',
    },
    text: {
      fr: 'Découvrez la ville et toutes ses richesses.',
      en: 'Discover the city and all its riches.',
    },
  },
  {
    image: '/images/slider-4.webp',
    title: {
      fr: 'Trouvez ICI les informations que vous recherchez...',
      en: 'Find HERE the information you are looking for...',
    },
    text: {
      fr: '...données et statistiques de la cité capitale',
      en: '...data and statistics on the capital city',
    },
  },
  {
    image: '/images/slider-5.webp',
    title: {
      fr: 'Étayez, analysez, décidez... Plus de soucis !',
      en: 'Substantiate, analyze, decide... No more worries!',
    },
    text: {
      fr: 'Les données sur les thématiques urbaines vous y aideront.',
      en: 'Data on urban themes will help you do it.',
    },
  },
  {
    image: '/images/slider-6.webp',
    title: {
      fr: 'Informations sur les grands projets...',
      en: 'Information on major projects...',
    },
    text: {
      fr: '...opportunités d\'urbanisme à Yaoundé',
      en: '...urban planning opportunities in Yaoundé',
    },
  },
  {
    image: '/images/slider-7.webp',
    title: {
      fr: 'Répertoire électronique d\'accès aux données urbaines...',
      en: 'Electronic directory for accessing urban data...',
    },
    text: {
      fr: '...pour éviter de refaire les mêmes choses, de chercher à collecter des informations qui existent par ailleurs',
      en: '...to avoid redoing the same things and collecting information that already exists elsewhere',
    },
  },
  {
    image: '/images/slider-8.webp',
    title: {
      fr: 'L\'Agence Privée de Promotion de l\'urbanisme et de l\'Informatique (APPUI)...',
      en: 'The Private Agency for the Promotion of Urban Planning and Information Technology (APPUI)...',
    },
    text: {
      fr: '...Une référence de choix au Cameroun !',
      en: '...A leading reference in Cameroon!',
    },
  },
]

const Hero = () => {
  const locale = useLocale() as 'fr' | 'en'
  const [index, setIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [paused, setPaused] = useState(false)
  const elapsed = useRef(0)

  const goTo = (i: number) => {
    elapsed.current = 0
    setProgress(0)
    setIndex((i + slides.length) % slides.length)
  }

  useEffect(() => {
    if (paused) return

    const timer = setInterval(() => {
      elapsed.current += TICK

      if (elapsed.current >= DURATION) {
        elapsed.current = 0
        setProgress(0)
        setIndex((i) => (i + 1) % slides.length)
      } else {
        setProgress((elapsed.current / DURATION) * 100)
      }
    }, TICK)

    return () => clearInterval(timer)
  }, [paused])

  return (
    <section className='w-full'>
      <MinWidthWrapper className='bg-background px-0! sm:px-4! md:px-8!'>
        <div
          className='relative w-full overflow-hidden bg-black'
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          aria-roledescription='carousel'
        >
          {/* SLIDES : fondu enchaine, sans defilement */}
          <div className='relative h-64 sm:h-80 lg:h-96'>
            {slides.map((slide, i) => (
              <div
                key={slide.image}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  i === index ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
                aria-hidden={i !== index}
              >
                <img
                  src={slide.image}
                  alt={slide.title[locale]}
                  className='absolute inset-0 h-full w-full object-cover'
                />
                <div className='absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent' />

                <div className='relative flex h-full items-center'>
                  <div className='max-w-xl px-14 text-white sm:px-20'>
                    <h3 className='text-xl leading-tight sm:text-2xl lg:text-3xl'>
                      {slide.title[locale]}
                    </h3>
                    <p className='mt-3 text-sm text-white/85 sm:text-base'>
                      {slide.text[locale]}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* BOUTONS PRECEDENT / SUIVANT */}
          <button
            type='button'
            onClick={() => goTo(index - 1)}
            className='absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center bg-black/40 text-white transition-colors hover:bg-black/70'
            aria-label={locale === 'fr' ? 'Précédent' : 'Previous'}
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type='button'
            onClick={() => goTo(index + 1)}
            className='absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center bg-black/40 text-white transition-colors hover:bg-black/70'
            aria-label={locale === 'fr' ? 'Suivant' : 'Next'}
          >
            <ChevronRight size={22} />
          </button>

          {/* TIMER : une barre par slide, celle active se remplit */}
          <div className='absolute inset-x-0 bottom-0 flex gap-1.5 px-6 pb-4'>
            {slides.map((slide, i) => (
              <button
                key={slide.image}
                type='button'
                onClick={() => goTo(i)}
                className='h-0.5 flex-1 bg-white/30'
                aria-label={`${locale === 'fr' ? 'Aller à la slide' : 'Go to slide'} ${i + 1}`}
                aria-current={i === index}
              >
                <span
                  className='block h-full bg-brand'
                  style={{ width: i < index ? '100%' : i === index ? `${progress}%` : '0%' }}
                />
              </button>
            ))}
          </div>
        </div>
      </MinWidthWrapper>
    </section>
  )
}

export default Hero