import { requestJson } from './http'

export function fetchCatalog() {
  return requestJson('/api/catalog')
}

