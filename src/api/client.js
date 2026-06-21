const API = '/api'

function getToken() {
  return localStorage.getItem('admin_token')
}

async function request(path, { method = 'GET', body, auth = true } = {}) {
  const headers = {}
  if (body && !(body instanceof FormData)) {
    headers['Content-Type'] = 'application/json'
    body = JSON.stringify(body)
  }
  if (auth) {
    const token = getToken()
    if (token) headers['Authorization'] = 'Bearer ' + token
  }

  const res = await fetch(API + path, { method, headers, body })
  let data
  try {
    data = await res.json()
  } catch {
    data = null
  }

  if (!res.ok) {
    return {
      error: data?.error || data?.message || `Request failed with status ${res.status}`,
      status: res.status,
    }
  }

  return data
}

export async function login(password) {
  return request('/admin/login', { method: 'POST', body: { password }, auth: false })
}

export async function getPublicContent() {
  return request('/content', { auth: false })
}

export async function getContent() {
  return request('/admin/content')
}

export async function saveContent(data) {
  return request('/admin/content', { method: 'POST', body: data })
}

export async function getPublicSkills() { return request('/skills', { auth: false }) }
export async function getSkills() { return request('/admin/skills') }
export async function saveSkill(skill) { return request('/admin/skills', { method: 'POST', body: skill }) }
export async function deleteSkill(id) { return request('/admin/skills/' + id, { method: 'DELETE' }) }

export async function getPublicWorks() { return request('/works', { auth: false }) }
export async function getWorks() { return request('/admin/works') }
export async function saveWork(work) { return request('/admin/works', { method: 'POST', body: work }) }
export async function deleteWork(id) { return request('/admin/works/' + id, { method: 'DELETE' }) }

// backward compatible aliases
export async function getPublicProjects() { return getPublicWorks() }
export async function getProjects() { return getWorks() }
export async function saveProject(project) { return saveWork(project) }
export async function deleteProject(id) { return deleteWork(id) }

export async function uploadFile(formData) {
  const token = getToken()
  const res = await fetch(API + '/admin/upload', { method: 'POST', body: formData, headers: token ? { 'Authorization': 'Bearer ' + token } : {} })
  return res.json()
}

export function setToken(token) { localStorage.setItem('admin_token', token) }
export function clearToken() { localStorage.removeItem('admin_token') }

export default { login, getContent, saveContent }
