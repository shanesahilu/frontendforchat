function ArticleDetail({ article }) {
  // simple markdown-ish rendering for headings and lists
  function renderContent(content) {
    if (!content) return null;

    // split by double newlines for paragraphs
    const blocks = content.split(/\n\n+/);

    return blocks.map((block, index) => {
      // check for headings
      if (block.startsWith('## ')) {
        return <h2 key={index}>{block.replace('## ', '')}</h2>;
      }
      if (block.startsWith('### ')) {
        return <h3 key={index}>{block.replace('### ', '')}</h3>;
      }
      if (block.startsWith('# ')) {
        return <h1 key={index}>{block.replace('# ', '')}</h1>;
      }

      // check for bullet lists
      if (block.includes('\n- ')) {
        const items = block.split('\n- ').filter(Boolean);
        return (
          <ul key={index}>
            {items.map((item, i) => (
              <li key={i}>{item.replace(/^- /, '')}</li>
            ))}
          </ul>
        );
      }

      // check for numbered lists
      if (/^\d+\.\s/.test(block)) {
        const items = block.split(/\n\d+\.\s/).filter(Boolean);
        return (
          <ol key={index}>
            {items.map((item, i) => (
              <li key={i}>{item.replace(/^\d+\.\s/, '')}</li>
            ))}
          </ol>
        );
      }

      // regular paragraph
      return <p key={index}>{block}</p>;
    });
  }

  return (
    <article className="article-detail">
      <header className="article-header">
        <h1>{article.title}</h1>
        
        <div className="article-info">
          {article.is_updated_version && (
            <span className="badge enhanced large">AI Enhanced Version</span>
          )}
          
          <div className="meta-row">
            <span className="author">By {article.author || 'Unknown'}</span>
            <span className="separator">•</span>
            <span className="date">
              {new Date(article.published_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </span>
          </div>

          {article.source_url && (
            <a 
              href={article.source_url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="source-link"
            >
              View Original Source ↗
            </a>
          )}
        </div>
      </header>

      {/* show link to original if this is enhanced version */}
      {article.original_article && (
        <div className="original-notice">
          <span>📝 This is an enhanced version of: </span>
          <strong>{article.original_article.title}</strong>
        </div>
      )}

      {/* show enhanced versions if they exist */}
      {article.updated_versions && article.updated_versions.length > 0 && (
        <div className="versions-notice">
          <span>✨ This article has {article.updated_versions.length} AI-enhanced version(s)</span>
        </div>
      )}

      <div className="article-content">
        {renderContent(article.content)}
      </div>
    </article>
  );
}

export default ArticleDetail;
