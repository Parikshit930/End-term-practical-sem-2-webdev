import { useState } from 'react'

export default function App() {
  const [name, setName] = useState('')

  return (
    <div className="wrapper">
      <div className="card">
        <p className="eyebrow">React · Live Preview</p>
        <h1 className="title">What's your name?</h1>

        <div className="input-wrap">
          <input
            type="text"
            placeholder="Type your name here…"
            value={name}
            onChange={e => setName(e.target.value)}
            maxLength={60}
            autoFocus
          />
          <div className="input-bar" />
        </div>

        <div className="display-section">
          <p className="display-label">Hello,</p>
          <div className={`name-display ${name.trim() === '' ? 'empty' : ''}`}>
            {name.trim() === '' ? 'your name appears here…' : name}
          </div>
          <p className={`char-count ${name.length > 0 ? 'active' : ''}`}>
            {name.length} / 60 characters
          </p>
        </div>
      </div>
    </div>
  )
}
