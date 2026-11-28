import PropTypes from 'prop-types'

export function Post({ title, contents, author, createdAt }) {
  const date = createdAt ? new Date(createdAt) : null
  const validDate = date && !Number.isNaN(date.getTime())
  return (
    <article className="story-card">
      <div className="story-card-top"><span className="story-label">FIELD NOTES</span><span className="story-number" aria-hidden="true">✳</span></div>
      <h3>{title}</h3>
      <p className="story-excerpt">{contents || 'A story waiting to be told.'}</p>
      <div className="story-meta"><span className="author-avatar">{(author || 'A').trim().charAt(0).toUpperCase()}</span><span className="story-author">{author || 'Anonymous'}</span>{validDate && <><span className="meta-divider">·</span><time dateTime={date.toISOString()}>{date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</time></>}</div>
    </article>
  )
}
Post.propTypes = { title: PropTypes.string.isRequired, contents: PropTypes.string, author: PropTypes.string, createdAt: PropTypes.string }
