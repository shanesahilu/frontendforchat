function ArticleList({ articles, selectedId, onSelect }) {
  if (articles.length === 0) {
    return (
      <div className="empty-list">
        <p>No articles found</p>
      </div>
    );
  }

  return (
    <ul className="article-list">
      {articles.map(article => (
        <li 
          key={article.id}
          className={`article-item ${selectedId === article.id ? 'selected' : ''}`}
          onClick={() => onSelect(article)}
        >
          <div className="article-item-content">
            <h3 className="article-title">{article.title}</h3>
            
            {/* show badge for enhanced articles */}
            {article.is_updated_version && (
              <span className="badge enhanced">AI Enhanced</span>
            )}
            
            <p className="article-excerpt">
              {article.excerpt || article.content?.substring(0, 100) + '...'}
            </p>
            
            <div className="article-meta">
              <span className="author">{article.author || 'Unknown'}</span>
              <span className="date">
                {new Date(article.published_at).toLocaleDateString()}
              </span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ArticleList;
