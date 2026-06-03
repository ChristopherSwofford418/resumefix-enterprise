import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const BLUE = '#2563EB'
const NAVY = '#0f172a'

const styles = {
  container: {
    maxWidth: 720,
    margin: '0 auto',
    padding: '48px 24px 80px',
  },
  back: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    fontSize: 14,
    fontWeight: 600,
    color: '#60a5fa',
    marginBottom: 32,
  },
  meta: {
    fontSize: 13,
    color: '#475569',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: 16,
  },
  h1: {
    fontSize: 'clamp(28px, 5vw, 44px)',
    fontWeight: 800,
    color: '#f1f5f9',
    letterSpacing: '-0.5px',
    lineHeight: 1.15,
    marginBottom: 24,
  },
  cover: {
    width: '100%',
    borderRadius: 16,
    marginBottom: 40,
    maxHeight: 400,
    objectFit: 'cover',
  },
  body: {
    fontSize: 17,
    color: '#94a3b8',
    lineHeight: 1.8,
  },
  error: {
    textAlign: 'center',
    padding: '80px 24px',
    color: '#475569',
  },
}

export default function BlogPost() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    async function fetchPost() {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .single()
      if (error || !data) setNotFound(true)
      else setPost(data)
      setLoading(false)
    }
    fetchPost()
  }, [slug])

  if (loading) return <div style={styles.error}>Loading...</div>
  if (notFound || !post) return (
    <div style={styles.error}>
      <h2 style={{ color: '#f1f5f9' }}>Post not found.</h2>
      <Link to="/blog" style={{ color: '#60a5fa', fontWeight: 600, display: 'block', marginTop: 16 }}>← Back to Blog</Link>
    </div>
  )

  return (
    <div style={styles.container}>
      <Link to="/blog" style={styles.back}>← Back to Blog</Link>
      <p style={styles.meta}>
        {post.published_at ? new Date(post.published_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : ''}
      </p>
      <h1 style={styles.h1}>{post.title}</h1>
      {post.cover_image && (
        <img src={post.cover_image} alt={post.title} style={styles.cover} />
      )}
      <div
        style={styles.body}
        dangerouslySetInnerHTML={{ __html: post.content || post.body || '' }}
      />
    </div>
  )
}
