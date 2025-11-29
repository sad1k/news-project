import { Link } from 'react-router-dom'
import { Article } from '../types'
import './ArticleCard.css'

interface ArticleCardProps {
  article: Article
  index?: number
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

export const ArticleCard = ({ article, index = 0 }: ArticleCardProps) => {
  const date = new Date(article.publishedAt)
  const formattedDate = date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
  })

  return (
    <Link 
      to={`/article/${article.id}`} 
      className="article-card"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="card-image-wrapper">
        <img 
          src={article.imageUrl} 
          alt={article.title}
          className="card-image"
          loading="lazy"
        />
        <div className="card-overlay"></div>
        <span 
          className="card-category"
          style={{ backgroundColor: categoryColors[article.category] }}
        >
          {categoryNames[article.category]}
        </span>
      </div>
      <div className="card-content">
        <h3 className="card-title">{article.title}</h3>
        <p className="card-excerpt">{article.excerpt}</p>
        <div className="card-meta">
          <span className="card-author">{article.author}</span>
          <span className="card-separator">•</span>
          <span className="card-date">{formattedDate}</span>
          <span className="card-separator">•</span>
          <span className="card-read-time">{article.readTime} мин</span>
        </div>
      </div>
    </Link>
  )
}

