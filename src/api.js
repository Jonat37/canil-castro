const BASE = '/api'

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, options)
  if (res.status === 204) return null
  const body = await res.json()
  if (!res.ok) throw new Error(body.error || 'Erro na requisição')
  return body
}

export function createSubmission(data) {
  return request('/submissions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
}

export function getSubmissions() {
  return request('/submissions')
}

export function getSubmission(id) {
  return request(`/submissions/${id}`)
}

export function deleteSubmission(id) {
  return request(`/submissions/${id}`, { method: 'DELETE' })
}
