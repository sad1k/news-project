export interface Article {
  id: string
  title: string
  excerpt: string
  content: string
  category: Category
  author: string
  publishedAt: string
  imageUrl: string
  readTime: number
  featured: boolean
}

export type Category = 'tech' | 'politics' | 'sport' | 'culture' | 'economy'

export interface CategoryInfo {
  id: Category
  name: string
  description: string
}

