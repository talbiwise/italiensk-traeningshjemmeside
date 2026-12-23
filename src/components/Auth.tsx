import { useState, type FormEvent } from 'react'
import type { SupabaseClient } from '@supabase/supabase-js'
import { Tube } from './Tubes'
import { FlagRibbon } from './Flag'
import { PHOTO } from '../data/photos'

export function Auth({ client }: { client: SupabaseClient }) {
  const [mode, setMode] = useState<'login' | 'signup' | 'reset'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setMsg(null)
    const redirect = window.location.origin + window.location.pathname
    try {
      if (mode === 'login') {
        const { error } = await client.auth.signInWithPassword({ email, password })
        if (error) throw error
      } else if (mode === 'signup') {
        const { data, error } = await client.auth.signUp({ email, password, options: { emailRedirectTo: redirect } })
        if (error) throw error
        if (!data.session) setMsg('Tjek din mail og klik på linket for at bekræfte kontoen.')
      } else {
        const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo: redirect })
        if (error) throw error
        setMsg('Tjek din mail for et link til at logge ind og vælge en ny adgangskode.')
      }
    } catch (err) {
      setMsg(err instanceof Error ? err.message : String(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="screen auth">
      <div className="cover">
        <img src={PHOTO.katedral} alt="Katedralen i Palermo" width="1024" height="683" />
        <FlagRibbon />
      </div>
      <Tube tone="done" className="auth-tube" />
      <h1>Rigatonny</h1>
      <p className="muted">Log ind for at gemme din status på alle dine enheder.</p>
      <form onSubmit={submit}>
        <label>
          E-mail
          <input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        {mode !== 'reset' && (
          <label>
            Adgangskode
            <input
              type="password"
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
        )}
        <button className="primary" disabled={busy}>
          {mode === 'login' ? 'Log ind' : mode === 'signup' ? 'Opret konto' : 'Send link'}
        </button>
      </form>
      {msg && <p className="msg">{msg}</p>}
      <p className="links">
        {mode !== 'login' && <button className="link" onClick={() => setMode('login')}>Log ind</button>}
        {mode !== 'signup' && <button className="link" onClick={() => setMode('signup')}>Opret konto</button>}
        {mode !== 'reset' && <button className="link" onClick={() => setMode('reset')}>Glemt adgangskode</button>}
      </p>
    </div>
  )
}
