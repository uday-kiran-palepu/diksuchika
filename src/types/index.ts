export type Service = {
  id: string
  title: string
  description: string
  icon: string
  deliverables: string[]
}

export type Course = {
  id: string
  title: string
  category: CourseCategory
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  duration: string
  price: string
  syllabus: string[]
  featured?: boolean
}

export type CourseCategory =
  | 'Technical'
  | 'Non-Technical'
  | 'Aptitude & Reasoning'
  | 'Digital Marketing'
  | 'Creative Arts'

export type Workshop = {
  id: string
  title: string
  track: string
  date: string
  seatsTotal: number
  seatsTaken: number
  mode: 'Live' | 'Hybrid'
  description: string
}

export type AiTool = {
  id: string
  name: string
  category: string
  description: string
  previewGradient: string
}

export type ResourceTier = 'regular' | 'crucial'

export type KnowledgeResource = {
  id: string
  title: string
  type: 'Notion Prompt' | 'Guide' | 'Roadmap' | 'Cheat Sheet'
  tier: ResourceTier
  priceInr: number
  description: string
  tags: string[]
}

export type Testimonial = {
  id: string
  name: string
  role: string
  quote: string
  rating: number
}

export type ProcessStep = {
  step: number
  title: string
  description: string
}

export type PassType = 'single' | 'crucial' | 'monthly'
