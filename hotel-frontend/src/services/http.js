export async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  })

  const text = await response.text()
  let payload = {}

  if (text) {
    try {
      payload = JSON.parse(text)
    } catch {
      throw new Error('No se pudo procesar la respuesta.')
    }
  }

  if (!response.ok) {
    throw new Error(payload.message || 'No se pudo completar la solicitud.')
  }

  return payload
}

