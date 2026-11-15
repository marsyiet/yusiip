"use client"

import React, { useEffect, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'

const API = process.env.NEXT_PUBLIC_STRAPI_URL
const REFRESH = 60000

interface Stats {
  online: number
  today: number
  month: number
  year: number
  total: number
}

const newId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`

const getVisitorId = () => {
  try {
    let id = localStorage.getItem('visitor-id')
    if (!id) {
      id = newId()
      localStorage.setItem('visitor-id', id)
    }
    return id
  } catch {
    return newId()
  }
}

const hit = async (id: string, count: boolean) => {
  try {
    await fetch(`${API}/visits/hit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, count }),
    })
  } catch {}
}

const load = async (): Promise<Stats | null> => {
  try {
    const res = await fetch(`${API}/visits/stats`, { cache: 'no-store' })
    return res.ok ? ((await res.json()) as Stats) : null
  } catch {
    return null
  }
}

const VisitStats = () => {
  const t = useTranslations('VisitStats')
  const locale = useLocale()
  const [stats, setStats] = useState<Stats | null>(null)

  useEffect(() => {
    const id = getVisitorId()

    // Une visite est comptée une seule fois par session de navigateur
    let counted = false
    try {
      counted = sessionStorage.getItem('visit-counted') === '1'
      sessionStorage.setItem('visit-counted', '1')
    } catch {}

    const tick = async (count: boolean) => {
      await hit(id, count)
      const data = await load()
      if (data) setStats(data)
    }

    tick(!counted)
    const timer = setInterval(() => tick(false), REFRESH)
    return () => clearInterval(timer)
  }, [])

  const format = (value?: number) =>
    value === undefined ? '-' : value.toLocaleString(locale)

  const rows: { label: string; value?: number }[] = [
    { label: t('online'), value: stats?.online },
    { label: t('today'), value: stats?.today },
    { label: t('month'), value: stats?.month },
    { label: t('year'), value: stats?.year },
    { label: t('total'), value: stats?.total },
  ]

  return (
    <dl className='flex flex-col text-sm'>
      {rows.map((row) => (
        <div
          key={row.label}
          className='flex items-center justify-between gap-4 border-b border-white/10 py-2 last:border-0'
        >
          <dt className='text-slate-300'>{row.label}</dt>
          <dd className='font-medium tabular-nums text-white'>{format(row.value)}</dd>
        </div>
      ))}
    </dl>
  )
}

export default VisitStats