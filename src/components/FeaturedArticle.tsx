import { Link } from 'react-router-dom'
import { Article } from '../types'
import './FeaturedArticle.css'

interface FeaturedArticleProps {
  article: Article
  priority?: 'primary' | 'secondary'
}

const categoryColors: Record<string, string> = {
  tech: 'var(--color-category-tech)',
  politics: 'var(--color-category-politics)',
  sport: 'var(--color-category-sport)',
  culture: 'var(--color-category-culture)',
  economy: 'var(--color-category-economy)',
}

const categoryNames: Record<string, string> = {
  tech: 'Технологии',
  politics: 'Политика',
  sport: 'Спорт',
  culture: 'Культура',
  economy: 'Экономика',
}

export const FeaturedArticle = ({ article, priority = 'primary' }: FeaturedArticleProps) => {
  const date = new Date(article.publishedAt)
  const formattedDate = date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <Link 
      to={`/article/${article.id}`} 
      className={`featured-article featured-${priority}`}
    >
      <div className="featured-image-wrapper">
        <img 
          src={article.imageUrl} 
          alt={article.title}
          className="featured-image"
        />
        <div className="featured-gradient"></div>
      </div>
      <div className="featured-content">
        <span 
          className="featured-category"
          style={{ backgroundColor: categoryColors[article.category] }}
        >
          {categoryNames[article.category]}
        </span>
        <h2 className="featured-title">{article.title}</h2>
        {priority === 'primary' && (
          <p className="featured-excerpt">{article.excerpt}</p>
        )}
        <div className="featured-meta">
          <span className="featured-author">{article.author}</span>
          <span className="featured-separator">•</span>
          <span className="featured-date">{formattedDate}</span>
          <span className="featured-separator">•</span>
          <span className="featured-read-time">{article.readTime} мин чтения</span>
        </div>
      </div>
    </Link>
  )
}

