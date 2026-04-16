import { requestJson } from './http'

export function fetchAccountByEmail(email) {
  return requestJson(`/api/account?email=${encodeURIComponent(email)}`)
}

