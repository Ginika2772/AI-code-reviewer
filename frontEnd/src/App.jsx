import { useState, useEffect } from 'react'
import "prismjs/themes/prism-tomorrow.css"
import Editor from "react-simple-code-editor"
import prism from "prismjs"
import Markdown from "react-markdown"
import rehypeHighlight from "rehype-highlight"
import "highlight.js/styles/github-dark.css"
import axios from 'axios'
import './App.css'

function App() {
  const [code, setCode] = useState(`function sum() {\n  return 1 + 1\n}`)
  const [review, setReview] = useState('')
  const [history, setHistory] = useState([])
  const [loadingReview, setLoadingReview] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [activeHistoryId, setActiveHistoryId] = useState(null)

  useEffect(() => {
    prism.highlightAll()
    fetchHistory()
  }, [])

  async function fetchHistory() {
    try {
      const response = await axios.get('http://localhost:3000/ai/history')
      setHistory(response.data)
    } catch (error) {
      console.error('Failed to fetch history:', error)
    }
  }

  async function reviewCode() {
    if (!code.trim()) return
    setLoadingReview(true)
    setReview('')
    setActiveHistoryId(null)
    try {
      const response = await axios.post('http://localhost:3000/ai/get-review', { code })
      setReview(response.data)
      fetchHistory()
    } catch (error) {
      setReview('**Error:** Failed to get review. Please try again.')
    } finally {
      setLoadingReview(false)
    }
  }

  function loadFromHistory(item) {
    setCode(item.code)
    setReview(item.review)
    setActiveHistoryId(item._id)
    setShowHistory(false)
  }

  async function deleteFromHistory(e, id) {
    e.stopPropagation()
    try {
      await axios.delete(`http://localhost:3000/ai/history/${id}`)
      setHistory(prev => prev.filter(item => item._id !== id))
      if (activeHistoryId === id) {
        setReview('')
        setActiveHistoryId(null)
      }
    } catch (error) {
      console.error('Failed to delete:', error)
    }
  }

  function formatDate(dateStr) {
    const d = new Date(dateStr)
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
  }

  function previewCode(code) {
    const firstLine = code.trim().split('\n')[0]
    return firstLine.length > 40 ? firstLine.slice(0, 40) + '...' : firstLine
  }

  return (
    <div className="app-wrapper">

      {/* Top bar */}
      <header className="topbar">
        <span className="topbar-title">AI Code Reviewer</span>
        <button
          className="history-toggle"
          onClick={() => setShowHistory(!showHistory)}
        >
          {showHistory ? 'Close History' : `History (${history.length})`}
        </button>
      </header>

      <div className="app-body">

        {/* History Sidebar */}
        {showHistory && (
          <aside className="history-sidebar">
            <h3 className="history-heading">Past Reviews</h3>
            {history.length === 0 ? (
              <p className="history-empty">No reviews yet. Submit your first code!</p>
            ) : (
              <ul className="history-list">
                {history.map(item => (
                  <li
                    key={item._id}
                    className={`history-item ${activeHistoryId === item._id ? 'active' : ''}`}
                    onClick={() => loadFromHistory(item)}
                  >
                    <span className="history-code-preview">{previewCode(item.code)}</span>
                    <span className="history-date">{formatDate(item.createdAt)}</span>
                    <button
                      className="history-delete"
                      onClick={(e) => deleteFromHistory(e, item._id)}
                      title="Delete"
                    >✕</button>
                  </li>
                ))}
              </ul>
            )}
          </aside>
        )}

        {/* Main content */}
        <main className="main-content">
          <div className="left">
            <div className="code">
              <Editor
                value={code}
                onValueChange={code => setCode(code)}
                highlight={code => prism.highlight(code, prism.languages.javascript, 'javascript')}
                padding={10}
                style={{
                  fontFamily: '"Fira code", "Fira Mono", monospace',
                  fontSize: 16,
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  height: '100%',
                  width: '100%'
                }}
              />
            </div>
            <div onClick={!loadingReview ? reviewCode : null} className={`review ${loadingReview ? 'loading' : ''}`}>
              {loadingReview ? 'Reviewing...' : 'Review'}
            </div>
          </div>

          <div className="right">
            {loadingReview ? (
              <div className="loading-msg">Analysing your code...</div>
            ) : review ? (
              <Markdown rehypePlugins={[rehypeHighlight]}>{review}</Markdown>
            ) : (
              <div className="placeholder-msg">Your review will appear here</div>
            )}
          </div>
        </main>

      </div>
    </div>
  )
}

export default App
