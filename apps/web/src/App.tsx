import { useCallback, useEffect, useState } from 'react'
import { api } from './api/client'
import type { components } from './api/schema'

type Health = components['schemas']['HealthResponse']

export default function App() {
  const [health, setHealth] = useState<Health | null>(null)
  const [httpStatus, setHttpStatus] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const checkHealth = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const { data, error: apiError, response } = await api.GET('/health')
      setHttpStatus(response.status)

      if (data) {
        setHealth(data)
      } else if (apiError && typeof apiError === 'object' && 'status' in apiError) {
        setHealth(apiError as Health)
      } else {
        setHealth(null)
        setError(`Error inesperado (HTTP ${response.status})`)
      }
    } catch (err) {
      setHealth(null)
      setHttpStatus(null)
      setError(err instanceof Error ? err.message : 'Error de red')
    } finally {
      setLoading(false)
    }
  }, [])

 useEffect(() => {
    let active = true

    async function initialCheck() {
      try {
        const { data, error: apiError, response } = await api.GET('/health')
        if (!active) return
        setHttpStatus(response.status)

        if (data) {
          setHealth(data)
        } else if (apiError && typeof apiError === 'object' && 'status' in apiError) {
          setHealth(apiError as Health)
        } else {
          setHealth(null)
          setError(`Error inesperado (HTTP ${response.status})`)
        }
      } catch (err) {
        if (!active) return
        setHealth(null)
        setHttpStatus(null)
        setError(err instanceof Error ? err.message : 'Error de red')
      } finally {
        if (active) setLoading(false)
      }
    }

    void initialCheck()
    return () => {
      active = false
    }
  }, [])

  const ok = health?.database === 'ok'

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-slate-800 rounded-2xl shadow-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Virtual Office · Status</h1>
          <span
            className={`text-xs px-2 py-1 rounded-full font-mono ${
              httpStatus === 200
                ? 'bg-emerald-500/20 text-emerald-300'
                : httpStatus === 503
                  ? 'bg-amber-500/20 text-amber-300'
                  : 'bg-slate-600/40 text-slate-300'
            }`}
          >
            HTTP {httpStatus ?? '—'}
          </span>
        </div>

        {loading && <p className="text-slate-400">Consultando…</p>}

        {!loading && error && (
          <div className="bg-red-500/20 text-red-300 px-3 py-2 rounded-lg text-sm">
            {error}
          </div>
        )}

        {!loading && health && (
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-400">API</dt>
              <dd className={health.status === 'healthy' ? 'text-emerald-300' : 'text-amber-300'}>
                {health.status}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-400">PostgreSQL</dt>
              <dd className={ok ? 'text-emerald-300' : 'text-amber-300'}>
                {health.database}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-400">Version</dt>
              <dd className="font-mono">{health.version}</dd>
            </div>
          </dl>
        )}

        <button
          type="button"
          onClick={checkHealth}
          disabled={loading}
          className="w-full py-2 rounded-lg bg-indigo-500 hover:bg-indigo-400 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
        >
          {loading ? 'Revisando…' : 'Volver a comprobar'}
        </button>
      </div>
    </div>
  )
}
