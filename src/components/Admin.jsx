import React from 'react'
import { login, getContent, saveContent, getSkills, saveSkill, deleteSkill, getWorks, saveWork, deleteWork, uploadFile, setToken, clearToken } from '../api/client'
import { useToast } from './Toast'

function AuthForm({ onLogin }) {
  const [password, setPassword] = React.useState('')
  const [err, setErr] = React.useState(null)
  const submit = async (e) => {
    e.preventDefault()
    const res = await login(password)
    if (res.token) {
      setToken(res.token)
      onLogin()
    } else {
      setErr(res.error || 'Login failed')
    }
  }
  return (
    <form onSubmit={submit} className="max-w-md mx-auto space-y-4">
      <h2 className="text-2xl font-bold">Admin login</h2>
      {err && <div className="text-red-600">{err}</div>}
      <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" className="w-full rounded p-2 border" />
      <div className="flex gap-2">
        <button className="px-4 py-2 rounded bg-slate-900 text-white">Login</button>
        <button type="button" onClick={() => { window.location = '/' }} className="px-4 py-2 rounded border">Back</button>
      </div>
    </form>
  )
}

export default function Admin() {
  const [authed, setAuthed] = React.useState(false)
  const [site, setSite] = React.useState({})
  const [skills, setSkills] = React.useState([])
  const [works, setWorks] = React.useState([])
  const showToast = useToast()

  React.useEffect(() => {
    async function init() {
      const c = await getContent()
      if (c?.error) {
        return
      }
      if (c.site) setSite(c.site)
      const s = await getSkills()
      if (!s?.error) setSkills(s || [])
      const p = await getWorks()
      if (!p?.error) setWorks(p || [])
      setAuthed(true)
    }
    init()
  }, [])

  const handleLogin = () => {
    setAuthed(true)
    // load content
    getContent().then(async (c) => {
      if (c.site) {
        const s = c.site
        const siteName = s.site_name || s.hero_name || ''
        const newSite = { ...s, site_name: siteName }
        setSite(newSite)
        if (!s.site_name && siteName) {
          // persist a derived site_name if it didn't exist
          await saveContent({ site_name: siteName })
        }
      }
    })
    getSkills().then(s => setSkills(s || []))
    getWorks().then(p => setWorks(p || []))
  }

  const saveSite = async () => {
    const payload = Object.entries(site).reduce((acc, [key, value]) => {
      if (value !== undefined && value !== null) acc[key] = value
      return acc
    }, {})
    await saveContent(payload)
    showToast('Saved', { type: 'success' })
  }

  const addSkill = () => setSkills([...skills, { name: '', description: '', percent: 50 }])
  const saveSkillItem = async (skill) => {
    await saveSkill(skill)
    const s = await getSkills(); setSkills(s || [])
    showToast('Skill saved', { type: 'success' })
  }
  const removeSkill = async (id) => {
    if (!id) {
      setSkills(skills.filter(s => !s.id))
      showToast('Skill removed', { type: 'success' })
      return
    }
    const res = await deleteSkill(id)
    if (res?.error) {
      showToast(`Delete failed: ${res.error}`, { type: 'error' })
      return
    }
    const s = await getSkills(); setSkills(s || [])
    showToast('Skill deleted', { type: 'success' })
  }

  const addWork = () => setWorks([...works, { title: '', description: '', image_path: '', tags: [] }])
  const saveWorkItem = async (work) => {
    await saveWork(work)
    const p = await getWorks(); setWorks(p || [])
    showToast('Work saved', { type: 'success' })
  }
  const removeWork = async (id) => {
    if (!id) {
      setWorks(works.filter(w => !w.id))
      showToast('Work removed', { type: 'success' })
      return
    }
    const res = await deleteWork(id)
    if (res?.error) {
      showToast(`Delete failed: ${res.error}`, { type: 'error' })
      return
    }
    const p = await getWorks(); setWorks(p || [])
    showToast('Work deleted', { type: 'success' })
  }

  const upload = async (file, cb) => {
    const fd = new FormData(); fd.append('file', file)
    const res = await uploadFile(fd)
    if (res.url) cb(res.url)
  }

  if (!authed) return <div className="p-8"> <AuthForm onLogin={handleLogin} /> </div>

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold">Admin Panel</h1>
          </div>
        </div>
        <div>
          <button onClick={() => { clearToken(); setAuthed(false) }} className="px-3 py-1 border rounded">Logout</button>
        </div>
      </div>

      <section className="rounded p-6 border">
        <h2 className="font-semibold">Site</h2>
        <div className="mt-3 space-y-3">
          <label className="block text-sm text-slate-600">Site name</label>
          <input value={site.site_name || ''} onChange={e => setSite({ ...site, site_name: e.target.value })} placeholder="Site name" className="mt-1 border p-2 rounded w-full" />
          <div>
            <button onClick={saveSite} className="px-4 py-2 rounded bg-slate-900 text-white">Save Site</button>
          </div>
        </div>
      </section>

      <section className="rounded p-6 border">
        <h2 className="font-semibold">Hero</h2>
        <div className="mt-3 grid gap-6 md:grid-cols-2 items-start">
          <div className="space-y-3">
            <label className="block text-sm text-slate-600">Hero tagline (top badge)</label>
            <input value={site.hero_tagline || ''} onChange={e => setSite({ ...site, hero_tagline: e.target.value })} className="border p-2 w-full rounded" placeholder="Hero tagline (top badge)" />
            <label className="block text-sm text-slate-600">Name</label>
            <input value={site.hero_name || ''} onChange={e => setSite({ ...site, hero_name: e.target.value })} className="border p-2 w-full rounded" placeholder="Name" />
            <label className="block text-sm text-slate-600">Description</label>
            <textarea value={site.hero_description || ''} onChange={e => setSite({ ...site, hero_description: e.target.value })} className="border p-2 w-full rounded" placeholder="Description" />
            <label className="block text-sm text-slate-600">CV download link</label>
            <input value={site.hero_cv_link || ''} onChange={e => setSite({ ...site, hero_cv_link: e.target.value })} className="border p-2 w-full rounded" placeholder="CV download link" />
            <label className="block text-sm text-slate-600">Hero card title</label>
            <input value={site.hero_public_title || ''} onChange={e => setSite({ ...site, hero_public_title: e.target.value })} className="border p-2 w-full rounded" placeholder="Hero card title" />
            <label className="block text-sm text-slate-600">Hero card public description</label>
            <textarea value={site.hero_public_description || ''} onChange={e => setSite({ ...site, hero_public_description: e.target.value })} className="border p-2 w-full rounded" placeholder="Hero card public description" />
            <div>
              <button onClick={saveSite} className="px-4 py-2 rounded bg-slate-900 text-white">Save Hero</button>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="w-full max-w-xs text-center">
              {site.hero_image ? (
                <img src={site.hero_image} alt="Hero preview" className="w-full rounded-lg border object-cover h-48" />
              ) : (
                <div className="w-full h-48 rounded-lg bg-slate-100 flex items-center justify-center text-sm text-slate-600">No hero image</div>
              )}
              <div className="mt-3 flex flex-col items-center gap-2">
                <label className="px-3 py-1 bg-slate-200 rounded cursor-pointer">
                  Upload Image
                  <input type="file" className="hidden" onChange={async (e) => { const f = e.target.files[0]; if (!f) return; await upload(f, (url) => { setSite({ ...site, hero_image: url }) }) }} />
                </label>
                <div className="text-sm text-slate-600">{site.hero_image ? site.hero_image.split('/').pop() : 'No file'}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded p-6 border">
        <h2 className="font-semibold">About</h2>
        <div className="mt-3 space-y-3">
          <label className="block text-sm text-slate-600">About Me description</label>
          <textarea value={site.about_description || ''} onChange={e => setSite({ ...site, about_description: e.target.value })} className="border p-2 w-full rounded" rows="4" placeholder="About Me description" />
          <label className="block text-sm text-slate-600">My focus description (newline separated)</label>
          <textarea value={site.focus_description || ''} onChange={e => setSite({ ...site, focus_description: e.target.value })} className="border p-2 w-full rounded" rows="4" placeholder="My focus description (newline separated)" />
          <div>
            <button onClick={saveSite} className="px-4 py-2 rounded bg-slate-900 text-white">Save About</button>
          </div>
        </div>
      </section>

      <section className="rounded p-6 border">
        <h2 className="font-semibold">My Skills</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-slate-100 text-left">
                <th className="p-2 border">Name</th>
                <th className="p-2 border">Description</th>
                <th className="p-2 border">Percent</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {skills.map((sk, i) => (
                <tr key={sk.id || i} className="odd:bg-white even:bg-slate-50">
                  <td className="p-2 border"><input className="w-full border p-2 rounded" value={sk.name} onChange={e => { const s = [...skills]; s[i].name = e.target.value; setSkills(s) }} placeholder="Name" /></td>
                  <td className="p-2 border"><input className="w-full border p-2 rounded" value={sk.description} onChange={e => { const s = [...skills]; s[i].description = e.target.value; setSkills(s) }} placeholder="Description" /></td>
                  <td className="p-2 border"><input type="number" min="0" max="100" className="w-full border p-2 rounded" value={sk.percent} onChange={e => { const s = [...skills]; s[i].percent = Number(e.target.value); setSkills(s) }} /></td>
                  <td className="p-2 border space-x-2">
                    <button className="px-2 py-1 rounded bg-green-600 text-white" onClick={() => saveSkillItem(sk)}>Save</button>
                    <button className="px-2 py-1 rounded bg-red-600 text-white" onClick={() => removeSkill(sk.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4">
            <button onClick={addSkill} className="px-3 py-1 rounded border">Add Skill</button>
          </div>
        </div>
      </section>

      <section className="rounded p-6 border">
        <h2 className="font-semibold">My Works</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-slate-100 text-left">
                <th className="p-2 border">Title</th>
                <th className="p-2 border">Description</th>
                <th className="p-2 border">Tags</th>
                <th className="p-2 border">Image URL</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {works.map((work, i) => (
                <tr key={work.id || i} className="odd:bg-white even:bg-slate-50">
                  <td className="p-2 border"><input className="w-full border p-2 rounded" value={work.title} onChange={e => { const p = [...works]; p[i].title = e.target.value; setWorks(p) }} placeholder="Title" /></td>
                  <td className="p-2 border"><input className="w-full border p-2 rounded" value={work.description} onChange={e => { const p = [...works]; p[i].description = e.target.value; setWorks(p) }} placeholder="Description" /></td>
                  <td className="p-2 border"><input className="w-full border p-2 rounded" value={Array.isArray(work.tags) ? work.tags.join(', ') : (work.tags || '')} onChange={e => { const p = [...works]; p[i].tags = e.target.value; setWorks(p) }} placeholder="Tags, comma separated" /></td>
                  <td className="p-2 border">
                    <input className="w-full border p-2 rounded" value={work.image_path} onChange={e => { const p = [...works]; p[i].image_path = e.target.value; setWorks(p) }} placeholder="Image URL" />
                    <label className="mt-2 inline-flex items-center gap-2 px-2 py-1 bg-slate-200 rounded cursor-pointer">
                      Upload
                      <input type="file" className="hidden" onChange={async (e) => { const f = e.target.files[0]; await upload(f, (url) => { const p = [...works]; p[i].image_path = url; setWorks(p) }) }} />
                    </label>
                  </td>
                  <td className="p-2 border space-x-2">
                    <button className="px-2 py-1 rounded bg-green-600 text-white" onClick={() => saveWorkItem(work)}>Save</button>
                    <button className="px-2 py-1 rounded bg-red-600 text-white" onClick={() => removeWork(work.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4">
            <button onClick={addWork} className="px-3 py-1 rounded border">Add Work</button>
          </div>
        </div>
      </section>
    </div>
  )
}
