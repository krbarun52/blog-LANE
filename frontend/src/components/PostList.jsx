import PropTypes from 'prop-types'
import { Post } from './Post.jsx'
export function PostList({ posts = [] }) {
  if (!posts.length) return <div className="empty-state"><span className="empty-icon">✳</span><h3>No stories here yet.</h3><p>Try another author name, or be the first to share a story.</p></div>
  return <div className="story-grid">{posts.map(post => <Post {...post} key={post._id} />)}</div>
}
PostList.propTypes = { posts: PropTypes.arrayOf(PropTypes.object).isRequired }
