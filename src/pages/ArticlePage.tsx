import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getArticleById, articles } from '../data/articles'
import { ArticleCard } from '../components/ArticleCard'
import './ArticlePage.css'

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

export const ArticlePage = () => {
  const { id } = useParams()
  const article = getArticleById(id || '')
  const [copied, setCopied] = useState(false)

  const getShareUrl = () => window.location.href

  const shareToTelegram = () => {
    const url = encodeURIComponent(getShareUrl())
    const text = encodeURIComponent(article?.title || '')
    window.open(`https://t.me/share/url?url=${url}&text=${text}`, '_blank')
  }

  const shareToVK = () => {
    const url = encodeURIComponent(getShareUrl())
    const title = encodeURIComponent(article?.title || '')
    window.open(`https://vk.com/share.php?url=${url}&title=${title}`, '_blank')
  }

  const copyLink = async () => {
    await navigator.clipboard.writeText(getShareUrl())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (!article) {
    return (
      <main className="article-page">
        <div className="article-not-found">
          <h1>Статья не найдена</h1>
          <p>К сожалению, запрашиваемая статья не существует</p>
          <Link to="/" className="back-link">← Вернуться на главную</Link>
        </div>
      </main>
    )
  }

  const date = new Date(article.publishedAt)
  const formattedDate = date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  const relatedArticles = articles
    .filter(a => a.category === article.category && a.id !== article.id)
    .slice(0, 3)

  return (
    <main className="article-page">
      <article className="article">
        <div className="article-hero">
          <img 
            src={article.imageUrl} 
            alt={article.title}
            className="article-hero-image"
          />
          <div className="article-hero-overlay"></div>
        </div>

        <div className="article-container">
          <div className="article-header">
            <Link 
              to={`/category/${article.category}`}
              className="article-category"
              style={{ backgroundColor: categoryColors[article.category] }}
            >
              {categoryNames[article.category]}
            </Link>
            <h1 className="article-title">{article.title}</h1>
            <div className="article-meta">
              <div className="article-author-info">
                <div className="author-avatar">
                  {article.author.charAt(0)}
                </div>
                <div>
                  <span className="author-name">{article.author}</span>
                  <span className="article-date">{formattedDate}</span>
                </div>
              </div>
              <span className="article-read-time">{article.readTime} мин чтения</span>
            </div>
          </div>

          <div className="article-content">
            <p className="article-lead">{article.excerpt}</p>
            {article.content.split('\n\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="article-share">
            <span className="share-label">Поделиться:</span>
            <div className="share-buttons">
              <button className="share-btn" aria-label="Telegram" onClick={shareToTelegram}>
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
                </svg>
              </button>
              <button className="share-btn" aria-label="VK" onClick={shareToVK}>
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M12.785 16.241s.288-.032.436-.194c.136-.148.132-.427.132-.427s-.02-1.304.576-1.496c.588-.19 1.341 1.26 2.14 1.818.605.422 1.064.33 1.064.33l2.137-.03s1.117-.071.587-.964c-.043-.073-.308-.661-1.588-1.87-1.34-1.264-1.16-1.059.453-3.246.983-1.332 1.376-2.145 1.253-2.493-.117-.332-.84-.244-.84-.244l-2.406.015s-.178-.025-.31.056c-.13.079-.212.262-.212.262s-.382 1.03-.89 1.907c-1.07 1.85-1.499 1.948-1.674 1.832-.407-.267-.305-1.075-.305-1.648 0-1.793.267-2.54-.521-2.733-.262-.065-.454-.107-1.123-.114-.858-.009-1.585.003-1.996.208-.274.136-.485.44-.356.457.159.022.519.099.71.363.246.341.237 1.107.237 1.107s.142 2.11-.33 2.371c-.325.18-.77-.187-1.725-1.865-.489-.859-.859-1.81-.859-1.81s-.07-.176-.198-.272c-.154-.115-.37-.151-.37-.151l-2.286.015s-.343.01-.469.163c-.112.136-.009.418-.009.418s1.781 4.232 3.799 6.364c1.85 1.956 3.953 1.828 3.953 1.828h.952z"/>
                </svg>
              </button>
              <button className={`share-btn ${copied ? 'copied' : ''}`} aria-label="Copy link" onClick={copyLink}>
                {copied ? (
                  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                    <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </article>

      {relatedArticles.length > 0 && (
        <section className="related-section">
          <div className="related-container">
            <h2 className="related-title">Похожие новости</h2>
            <div className="related-grid">
              {relatedArticles.map((article, index) => (
                <ArticleCard key={article.id} article={article} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}

