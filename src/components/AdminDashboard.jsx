import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSubmissions, deleteSubmission } from '../api.js'

function formatDate(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

function calcAge(dobIso) {
  if (!dobIso) return null
  const dob = new Date(dobIso)
  const diff = Date.now() - dob.getTime()
  const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25))
  if (years < 1) {
    const months = Math.floor(diff / (1000 * 60 * 60 * 24 * 30.4))
    return `${months} ${months === 1 ? 'mês' : 'meses'}`
  }
  return `${years} ${years === 1 ? 'ano' : 'anos'}`
}

function initials(name) {
  if (!name) return '?'
  return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
}

export default function AdminDashboard({ onLogout }) {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [all, setAll] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getSubmissions()
      .then(setAll)
      .catch(() => setError('Erro ao carregar cadastros. Verifique se o servidor está rodando.'))
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim()
    if (!q) return all
    return all.filter(s =>
      s.nomeCompleto?.toLowerCase().includes(q) ||
      s.nomeCao?.toLowerCase().includes(q) ||
      s.telefone?.includes(q) ||
      s.email?.toLowerCase().includes(q)
    )
  }, [all, search])

  async function deleteClient(id, e) {
    e.stopPropagation()
    if (!window.confirm('Excluir este cadastro permanentemente?')) return
    try {
      await deleteSubmission(id)
      setAll(prev => prev.filter(s => s.id !== id))
    } catch {
      alert('Erro ao excluir cadastro. Tente novamente.')
    }
  }

  if (loading) {
    return (
      <div className="page-wide" style={{ textAlign: 'center', paddingTop: 80 }}>
        <p style={{ color: 'var(--color-mute)', fontSize: 15 }}>Carregando cadastros...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="page-wide" style={{ textAlign: 'center', paddingTop: 80 }}>
        <p style={{ color: 'var(--color-error)', fontSize: 15 }}>{error}</p>
      </div>
    )
  }

  return (
    <div className="page-wide">
      <h1>Painel Administrativo</h1>
      <p className="subtitle">Canil &amp; Adestramento Castro — {all.length} cadastro{all.length !== 1 ? 's' : ''} registrado{all.length !== 1 ? 's' : ''}</p>

      <div className="search-bar">
        <input
          className="search-input"
          placeholder="Buscar por tutor, cão, telefone ou e-mail..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <span style={{ fontSize: 13, color: 'var(--color-mute)', whiteSpace: 'nowrap' }}>
          {filtered.length} resultado{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <svg width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <h3>{search ? 'Nenhum resultado encontrado' : 'Nenhum cadastro ainda'}</h3>
          <p>{search ? 'Tente outros termos de busca.' : 'Quando tutores preencherem o formulário, aparecerão aqui.'}</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Tutor</th>
                <th>Cão</th>
                <th>Telefone</th>
                <th>E-mail</th>
                <th>Cadastro</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id} onClick={() => navigate(`/admin/cliente/${s.id}`)} style={{ cursor: 'pointer' }}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: '50%',
                        background: 'var(--color-primary)', color: 'var(--color-on-primary)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 12, fontWeight: 600, flexShrink: 0
                      }}>
                        {initials(s.nomeCompleto)}
                      </div>
                      <span className="td-name">{s.nomeCompleto || '—'}</span>
                    </div>
                  </td>
                  <td>
                    <div>
                      <div style={{ fontWeight: 500 }}>{s.nomeCao || '—'}</div>
                      <div className="td-mute">{calcAge(s.dataNascCao) || ''}</div>
                    </div>
                  </td>
                  <td>
                    <a href={`tel:${s.telefone}`} onClick={e => e.stopPropagation()} style={{ color: 'var(--color-ink)', textDecoration: 'underline', textDecorationColor: 'var(--color-hairline)' }}>
                      {s.telefone || '—'}
                    </a>
                  </td>
                  <td className="td-mute">{s.email || '—'}</td>
                  <td className="td-mute">{formatDate(s.createdAt)}</td>
                  <td>
                    <div className="td-actions" onClick={e => e.stopPropagation()}>
                      <button className="btn btn-sm btn-secondary" onClick={() => navigate(`/admin/cliente/${s.id}`)}>
                        Ver
                      </button>
                      {s.telefone && (
                        <a href={`tel:${s.telefone}`} className="btn btn-sm btn-accent">
                          Ligar
                        </a>
                      )}
                      <button className="btn btn-sm btn-ghost" onClick={(e) => deleteClient(s.id, e)} title="Excluir">
                        ×
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
