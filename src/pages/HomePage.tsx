import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { ArticleCard } from '../components/ArticleCard'
import { FeaturedArticle } from '../components/FeaturedArticle'
import { categories, getFeaturedArticles, getArticlesByCategory } from '../data/articles'
import './HomePage.css'

export const HomePage = () => {
  const { categoryId } = useParams()
  const [activeCategory, setActiveCategory] = useState(categoryId || 'all')

  useEffect(() => {
    setActiveCategory(categoryId || 'all')
  }, [categoryId])

  const featuredArticles = getFeaturedArticles()
  const filteredArticles = getArticlesByCategory(activeCategory)
  
  const showHero = !categoryId && activeCategory === 'all'
  const displayArticles = showHero 
    ? filteredArticles.filter(article => !article.featured)
    : filteredArticles

  const currentCategory = categories.find(c => c.id === categoryId)
  const filterCategory = categories.find(c => c.id === activeCategory)

  return (
    <main className="home">
      {showHero && (
        <section className="hero-section">
          <div className="hero-grid">
            {featuredArticles.slice(0, 1).map(article => (
              <FeaturedArticle 
                key={article.id} 
                article={article} 
                priority="primary" 
              />
            ))}
            {featuredArticles.slice(1, 3).map(article => (
              <FeaturedArticle 
                key={article.id} 
                article={article} 
                priority="secondary" 
              />
            ))}
          </div>
        </section>
      )}

      <section className="news-section">
        {categoryId ? (
          <div className="section-header">
            <h1 className="section-title">{currentCategory?.name || 'Все новости'}</h1>
            <p className="section-description">{currentCategory?.description}</p>
          </div>
        ) : (
          <div className="section-header">
            <h2 className="section-title">
              {activeCategory === 'all' ? 'Последние новости' : filterCategory?.name}
            </h2>
            {activeCategory !== 'all' && filterCategory && (
              <p className="section-description">{filterCategory.description}</p>
            )}
            <div className="category-filter">
              <button
                className={`filter-btn ${activeCategory === 'all' ? 'active' : ''}`}
                onClick={() => setActiveCategory('all')}
              >
                Все
              </button>
              {categories.map(category => (
                <button
                  key={category.id}
                  className={`filter-btn ${activeCategory === category.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="articles-grid">
          {displayArticles.map((article, index) => (
            <ArticleCard 
              key={article.id} 
              article={article} 
              index={index}
            />
          ))}
        </div>

        {displayArticles.length === 0 && (
          <div className="no-articles">
            <p>Новостей в этой категории пока нет</p>
          </div>
        )}
      </section>

      <section className="newsletter-section">
        <div className="newsletter-container">
          <div className="newsletter-content">
            <h3 className="newsletter-title">Подпишитесь на рассылку</h3>
            <p className="newsletter-text">
              Получайте самые важные новости прямо на почту каждое утро
            </p>
          </div>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Ваш email"
              className="newsletter-input"
            />
            <button type="submit" className="newsletter-btn">
              Подписаться
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}

