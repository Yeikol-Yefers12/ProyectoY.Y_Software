'use client'
import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, BedDouble, CalendarDays, CircleDollarSign, Sailboat, UserRound } from 'lucide-react'
import { USER_STORAGE_KEY } from '../constants/storage'
import { fetchAccountByEmail } from '../services/accountService'
import { formatCurrency } from '../utils/formatters'
import { Alert } from '../components/ui/Alert'
import { MetricCard, InfoCard, ReservationBlock } from '../components/profile/ProfileCards'
function ProfilePage() {
  const [user, setUser] = useState(null)
  const [account, setAccount] = useState(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const storedUser = localStorage.getItem(USER_STORAGE_KEY)
    if (!storedUser) {
      setError('No hay una sesion activa para mostrar el perfil del huesped.')
      return
    }

    const parsedUser = JSON.parse(storedUser)
    setUser(parsedUser)

    fetchAccountByEmail(parsedUser.email)
      .then((payload) => {
        setAccount(payload)
        setError('')
      })
      .catch((requestError) => {
        setError(requestError.message)
      })
  }, [])

  const totalPaid = useMemo(() => {
    if (!account) return 0
    const roomPaid = account.roomReservations.reduce((sum, item) => sum + Number(item.amount_paid || 0), 0)
    const tourPaid = account.tourReservations.reduce((sum, item) => sum + Number(item.amount_paid || 0), 0)
    return roomPaid + tourPaid
  }, [account])

  function handleLogout() {
    localStorage.removeItem(USER_STORAGE_KEY)
    setMessage('Sesion cerrada correctamente.')
    setUser(null)
    setAccount(null)
    setError('Vuelve a iniciar sesion desde la pagina principal para consultar tu cuenta.')
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0f437c] via-[#041a38] to-[#020b18] px-4 py-8 text-white md:px-6">
      <main className="mx-auto max-w-6xl">
        <section className="relative overflow-hidden rounded-[2.5rem] border border-cyan-400/30 bg-white/5 p-2 shadow-[0_32px_80px_rgba(2,15,30,0.9)] backdrop-blur-3xl">
          <div className="grid gap-6 p-4 lg:grid-cols-[0.95fr_1.25fr]">
            <aside className="rounded-[2.2rem] bg-[linear-gradient(135deg,_#0284c7_0%,_#034a79_100%)] p-6 text-white border border-sky-400/30 shadow-[inset_0_4px_20px_rgba(255,255,255,0.15)] relative overflow-hidden">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl"></div>
              <div className="relative flex items-center justify-between gap-3 border-b border-white/20 pb-4">
                <p className="text-[10px] uppercase tracking-[0.38em] text-cyan-100 font-bold">Cuenta del huésped</p>
                <button
                  type="button"
                  onClick={() => window.close()}
                  className="rounded-full border border-white/30 bg-white/10 text-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition hover:bg-white hover:text-[#034a79] shadow-sm"
                >
                  Cerrar
                </button>
              </div>

              <div className="relative mt-6 flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-white/40 bg-white/20 shadow-lg backdrop-blur-md">
                  <UserRound className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold tracking-tight text-white drop-shadow-sm">{account?.user?.fullName || user?.fullName || 'Mi perfil'}</h1>
                  <p className="mt-1 text-sm font-medium text-cyan-100">{account?.user?.email || user?.email || 'Sin sesion activa'}</p>
                </div>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                <MetricCard icon={BedDouble} label="Reservas de habitacion" value={account?.roomReservations?.length ?? 0} />
                <MetricCard icon={Sailboat} label="Reservas de tour" value={account?.tourReservations?.length ?? 0} />
                <MetricCard icon={CircleDollarSign} label="Pagos realizados" value={formatCurrency(totalPaid)} />
              </div>

              <div className="relative mt-10 grid grid-cols-2 gap-3 w-full max-w-sm mx-auto">
                <button
                  type="button"
                  onClick={() => (window.location.href = '/')}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-2 py-3 text-sm font-bold text-[#034a79] shadow-lg transition hover:scale-105"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Volver al sitio
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center justify-center rounded-full border border-red-300/40 bg-red-500/20 px-2 py-3 text-sm font-bold text-red-100 shadow-lg backdrop-blur-md transition hover:bg-red-500/40"
                >
                  Cerrar sesión
                </button>
              </div>
            </aside>

            <section className="space-y-6 rounded-[2.2rem] border border-cyan-500/30 bg-[linear-gradient(180deg,_#0a2245_0%,_#061a35_100%)] p-6 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-cyan-600/10 blur-[100px] pointer-events-none"></div>
              <div className="relative border-b border-cyan-500/20 pb-4">
                <p className="text-[10px] uppercase tracking-[0.35em] text-cyan-300 font-bold">Resumen del huésped</p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-white drop-shadow-sm">Mi perfil y actividad</h2>
              </div>

              {message ? <Alert tone="success">{message}</Alert> : null}
              {error ? <Alert tone="error">{error}</Alert> : null}

              <div className="grid gap-4 md:grid-cols-2">
                <InfoCard label="Nombre completo" value={account?.user?.fullName || '-'} />
                <InfoCard label="Correo" value={account?.user?.email || '-'} />
                <InfoCard label="Telefono" value={account?.user?.phone || '-'} />
                <InfoCard label="Ciudad" value={account?.user?.city || '-'} />
              </div>

              <ReservationBlock
                title="Reservas de habitacion"
                icon={BedDouble}
                items={(account?.roomReservations || []).map((item) => ({
                  title: item.room_type,
                  subtitle: `${item.check_in} a ${item.check_out} · ${item.guest_count}`,
                  meta: `${item.payment_status} · ${formatCurrency(item.amount_paid)} abonado`,
                }))}
                emptyText="Aun no tienes reservas de habitacion."
              />

              <ReservationBlock
                title="Reservas de tours"
                icon={Sailboat}
                items={(account?.tourReservations || []).map((item) => ({
                  title: item.selected_tour,
                  subtitle: `${item.tour_date} · ${item.people_count}`,
                  meta: `${item.payment_status} · ${formatCurrency(item.amount_paid)} abonado`,
                }))}
                emptyText="Aun no tienes reservas de tours."
              />
            </section>
          </div>
        </section>
      </main>
    </div>
  )
}

export default ProfilePage
