import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { createPost } from '../api/posts.js'

export function CreatePost({ onCreated }) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [contents, setContents] = useState('')
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: () => createPost({ title: title.trim(), author: author.trim(), contents: contents.trim() }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] })
      setTitle(''); setAuthor(''); setContents('')
      onCreated?.()
    },
  })
  const handleSubmit = e => { e.preventDefault(); if (title.trim() && contents.trim()) mutation.mutate() }

  return (
    <form className="create-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label className="form-field">Story title<input autoFocus name="title" value={title} onChange={e => setTitle(e.target.value)} placeholder="Give your story a title" maxLength={120} required /></label>
        <label className="form-field"><span className="form-label-row"><span>Author name</span><span className="optional-label">(optional)</span></span><input name="author" value={author} onChange={e => setAuthor(e.target.value)} placeholder="Enter your name" /></label>
      </div>
      <label className="form-field">Your story<textarea name="contents" value={contents} onChange={e => setContents(e.target.value)} placeholder="Start writing something wonderful..." rows={6} required /></label>
      {mutation.isError && <p className="form-error" role="alert">Could not publish: {mutation.error.message}</p>}
      <div className="form-actions"><span className="form-hint">Keep it real. Keep it yours.</span><button className="button button-accent" type="submit" disabled={!title.trim() || !contents.trim() || mutation.isPending}>{mutation.isPending ? 'Publishing...' : 'Publish story ↗'}</button></div>
      {mutation.isSuccess && <p className="form-success" role="status">Your story is live!</p>}
    </form>
  )
}
