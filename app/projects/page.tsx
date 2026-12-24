import type { Metadata } from 'next'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import caseStudies from '../../config/case-studies.json'

export const metadata: Metadata = {
  title: 'Project stories | Brad Luo',
  description: 'The problem, design, trade-offs and results of selected projects by Brad Luo.',
}

interface CaseStudy {
  id: string
  name: string
  period: string
  stack: string[]
  link?: { label: string; url: string }
  problem: string
  design: string
  tradeoff?: string
  result: string
}

const sections = [
  ['Problem', 'problem'],
  ['Design', 'design'],
  ['Trade-off', 'tradeoff'],
  ['Result', 'result'],
] as const

export default function ProjectStoriesPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/" className="text-sm text-muted-foreground hover:underline">
        ← Back to home
      </Link>
      <h1 className="text-3xl font-bold mt-4 mb-8">Project stories</h1>

      <div className="space-y-8">
        {(caseStudies as CaseStudy[]).map((study) => (
          <Card key={study.id} id={study.id}>
            <CardHeader>
              <CardTitle>{study.name}</CardTitle>
              {study.period && <p className="text-sm text-muted-foreground">{study.period}</p>}
              <div className="flex flex-wrap gap-2 pt-2">
                {study.stack.map((item) => (
                  <Badge key={item} variant="secondary">{item}</Badge>
                ))}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {sections.map(([label, key]) =>
                study[key] ? (
                  <div key={key}>
                    <h3 className="font-semibold">{label}</h3>
                    <p className="text-muted-foreground leading-relaxed">{study[key]}</p>
                  </div>
                ) : null
              )}
              {study.link && (
                <a href={study.link.url} target="_blank" rel="noopener noreferrer" className="inline-block text-sm text-blue-600 dark:text-blue-400 hover:underline">
                  {study.link.label} ↗
                </a>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
