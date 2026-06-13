import { useState } from 'react'

const ADMIN_PASSWORD = 'castro@admin'

export default function AdminLogin({ onLogin }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      if (password === ADMIN_PASSWORD) {
        onLogin()
      } else {
        setError('Senha incorreta. Tente novamente.')
        setLoading(false)
      }
    }, 400)
  }

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <img src="/logo-circular.jpeg" alt="Canil Castro" />
        <h2>Área Administrativa</h2>
        <p>Acesso restrito ao administrador do sistema.</p>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="field">
            <label>Senha de acesso</label>
            <input
              type="password"
              value={password}
              onChange={e => { setPassword(e.target.value); setError('') }}
              placeholder="Digite a senha..."
              autoFocus
              className={error ? 'error' : ''}
            />
            {error && <span className="field-error">{error}</span>}
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Verificando...' : 'Entrar'}
          </button>
        </form>
      </div>
    </div>
  )
}
