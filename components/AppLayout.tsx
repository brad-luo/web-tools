'use client'

import { useSession } from 'next-auth/react'
import { usePathname } from 'next/navigation'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import type { SocialLink } from '../types'

const pageTitles: Record<string, string> = {
  '/': 'Brad Luo',
  '/tools/url-encoder': 'URL Encoder/Decoder',
  '/tools/base64-converter': 'Base64 Converter',
  '/tools/json-formatter': 'JSON Formatter',
  '/tools/text-converter': 'Text Case Converter',
  '/tools/color-picker': 'Color Picker & Converter',
  '/tools/markdown-editor': 'Markdown Editor',
  '/tools/calendar-dashboard': 'Calendar Dashboard',
  '/tools/ai-chat': 'AI Chat',
  '/projects': 'Project Stories',
  '/account': 'Account Settings',
  '/login': 'Login',
}

interface AppLayoutProps {
  children: React.ReactNode
  footerTagline?: string
  footerSocialLinks?: SocialLink[]
}

export function AppLayout({ children, footerTagline, footerSocialLinks }: AppLayoutProps) {
  const { data: session, status } = useSession()
  const pathname = usePathname()

  const pageTitle = pageTitles[pathname] || 'Others'

  return (
    <div className="min-h-screen bg-background">
      <Header user={session?.user} title={pageTitle} isAuthenticating={status === 'loading'} />
      <main className="flex-1">
        {children}
      </main>
      <Footer tagline={footerTagline} socialLinks={footerSocialLinks} />
    </div>
  )
}
