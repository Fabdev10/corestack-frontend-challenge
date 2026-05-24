import { useEffect, useMemo, useState } from 'react'

const API_URL = 'https://jsonplaceholder.typicode.com/posts'

function normalizeText(value) {
  return value.trim().toLowerCase()
}

export default function App() {
  const [remotePosts, setRemotePosts] = useState([])
  const [customPosts, setCustomPosts] = useState([])
  const [query, setQuery] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [formValues, setFormValues] = useState({
    title: '',
    body: '',
    userId: ''
  })
  const [formErrors, setFormErrors] = useState({})

  async function loadPosts() {
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch(API_URL)
      if (!response.ok) {
        throw new Error('La richiesta non e andata a buon fine')
      }
      const data = await response.json()
      setRemotePosts(data)
    } catch {
      setError('Impossibile recuperare i post. Controlla la connessione e riprova.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadPosts()
  }, [])

  const posts = useMemo(() => {
    const merged = [...customPosts, ...remotePosts]
    const search = normalizeText(query)

    if (!search) {
      return merged
    }

    return merged.filter((post) => {
      const title = normalizeText(post.title)
      const body = normalizeText(post.body)
      return title.includes(search) || body.includes(search)
    })
  }, [remotePosts, customPosts, query])

  function handleInputChange(event) {
    const { name, value } = event.target
    setFormValues((current) => ({
      ...current,
      [name]: value
    }))

    if (formErrors[name]) {
      setFormErrors((current) => ({
        ...current,
        [name]: ''
      }))
    }
  }

  function validateForm() {
    const nextErrors = {}
    if (!formValues.title.trim()) {
      nextErrors.title = 'Il titolo e obbligatorio'
    }
    if (!formValues.body.trim()) {
      nextErrors.body = 'Il contenuto e obbligatorio'
    }
    if (formValues.userId && Number.isNaN(Number(formValues.userId))) {
      nextErrors.userId = 'User ID deve essere numerico'
    }
    setFormErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!validateForm()) {
      return
    }

    const newPost = {
      id: Date.now(),
      userId: formValues.userId ? Number(formValues.userId) : 0,
      title: formValues.title.trim(),
      body: formValues.body.trim()
    }

    setCustomPosts((current) => [newPost, ...current])
    setFormValues({ title: '', body: '', userId: '' })
    setFormErrors({})
  }

  return (
    <main className="page">
      <section className="hero">
        <p className="kicker">CoreStack Frontend Challenge</p>
        <h1>Post board</h1>
        <p>
          Visualizzazione post da API, gestione stati, validazione form e ricerca testuale.
        </p>
      </section>

      <section className="panel grid">
        <article className="card">
          <h2>Aggiungi un nuovo post</h2>
          <form onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="title">Titolo</label>
              <input
                id="title"
                name="title"
                value={formValues.title}
                onChange={handleInputChange}
                placeholder="Es. Aggiornamento prodotto"
              />
              {formErrors.title && <small className="error">{formErrors.title}</small>}
            </div>

            <div className="field">
              <label htmlFor="body">Contenuto</label>
              <textarea
                id="body"
                name="body"
                rows={5}
                value={formValues.body}
                onChange={handleInputChange}
                placeholder="Descrivi il contenuto del post"
              />
              {formErrors.body && <small className="error">{formErrors.body}</small>}
            </div>

            <div className="field">
              <label htmlFor="userId">User ID (opzionale)</label>
              <input
                id="userId"
                name="userId"
                value={formValues.userId}
                onChange={handleInputChange}
                placeholder="Es. 12"
              />
              {formErrors.userId && <small className="error">{formErrors.userId}</small>}
            </div>

            <button type="submit" className="btn-primary">
              Salva post
            </button>
          </form>
        </article>

        <article className="card">
          <div className="toolbar">
            <h2>Post disponibili</h2>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cerca per titolo o contenuto"
              aria-label="Cerca post"
            />
          </div>

          {isLoading && <p className="status">Caricamento in corso...</p>}
          {error && (
            <div className="status error-box">
              <p>{error}</p>
              <button type="button" onClick={loadPosts} className="btn-secondary">
                Riprova
              </button>
            </div>
          )}

          {!isLoading && !error && (
            <>
              <p className="count">{posts.length} post visibili</p>
              <ul className="post-list">
                {posts.map((post) => (
                  <li key={post.id} className="post-item">
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                    <span>User {post.userId}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </article>
      </section>
    </main>
  )
}