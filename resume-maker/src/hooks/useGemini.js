import { useState, useCallback } from 'react'

export function useGemini() {
  const [loading, setLoading] = useState({})

  const call = useCallback(async (key, prompt) => {
    const apiKey = localStorage.getItem('gemini_key')
    if (!apiKey) {
      return { error: 'No API key. Please add your Gemini API key first.' }
    }

    setLoading(prev => ({ ...prev, [key]: true }))

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
          })
        }
      )

      if (!res.ok) {
        const err = await res.json()
        return { error: err.error?.message || `Error ${res.status}` }
      }

      const data = await res.json()
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || ''
      return { text }
    } catch (e) {
      return { error: e.message }
    } finally {
      setLoading(prev => ({ ...prev, [key]: false }))
    }
  }, [])

  return { call, loading }
}
