import { requestJson } from './http'

export function createRoomReservation(payload) {
  return requestJson('/api/reservations/room', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function createTourReservation(payload) {
  return requestJson('/api/reservations/tour', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

