import { useState, useEffect } from 'react';
import ArticleList from './components/ArticleList';
import ArticleDetail from './components/ArticleDetail';
import Header from './components/Header';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

function App() {
  const [articles, setArticles] = useState([]);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [filter, setFilter] = useState('all'); // all, original, updated
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // fetch articles when component mounts or filter changes
  useEffect(() => {
    fetchArticles();
  }, [filter]);

  async function fetchArticles() {
    setLoading(true);
    setError(null);

    try {
      let url = `${API_URL}/articles?with_versions=true`;
      if (filter !== 'all') {
        url += `&type=${filter}`;
      }

      const response = await fetch(url);
      const data = await response.json();

      if (data.success) {
        setArticles(data.data);
      } else {
        setError('Failed to load articles');
      }
    } catch (err) {
      setError('Could not connect to API. Make sure Laravel is running on port 8000.');
    } finally {
      setLoading(false);
    }
  }

  // fetch single article with full details
  async function handleArticleSelect(article) {
    try {
      const response = await fetch(`${API_URL}/articles/${article.id}`);
      const data = await response.json();
      
      if (data.success) {
        setSelectedArticle(data.data);
      }
    } catch (err) {
      console.error('Failed to fetch article details:', err);
    }
  }

  return (
    <div className="app">
      <Header />
      
      <main className="main-content">
        {/* filter tabs */}
        <div className="filter-tabs">
          <button 
            className={`tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Articles
          </button>
          <button 
            className={`tab ${filter === 'original' ? 'active' : ''}`}
            onClick={() => setFilter('original')}
          >
            Original
          </button>
          <button 
            className={`tab ${filter === 'updated' ? 'active' : ''}`}
            onClick={() => setFilter('updated')}
          >
            AI Enhanced
          </button>
        </div>

        <div className="content-grid">
          {/* article list sidebar */}
          <aside className="sidebar">
            {loading && <div className="loading">Loading articles...</div>}
            {error && <div className="error">{error}</div>}
            {!loading && !error && (
              <ArticleList 
                articles={articles} 
                selectedId={selectedArticle?.id}
                onSelect={handleArticleSelect}
              />
            )}
          </aside>

          {/* article detail view */}
          <section className="article-view">
            {selectedArticle ? (
              <ArticleDetail article={selectedArticle} />
            ) : (
              <div className="no-selection">
                <h2>Select an article</h2>
                <p>Choose an article from the list to read it here</p>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
