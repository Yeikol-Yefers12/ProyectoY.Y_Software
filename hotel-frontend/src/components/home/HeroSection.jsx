'use client'
import { CalendarDays, CircleUserRound, ChevronRight, ShieldCheck, Mail, Lock, User, FileText, Phone, MapPin } from 'lucide-react'
import { QuickPill } from '../ui/QuickPill'
import { Field } from '../ui/FormFields'
import { Alert } from '../ui/Alert'
import { headerModules } from '../../data/homeData'

export function HeroSection({
  user,
  profileMenuRef,
  profileMenuOpen,
  setProfileMenuOpen,
  heroAuthOpen,
  setHeroAuthOpen,
  authMode,
  setAuthMode,
  loginForm,
  setLoginForm,
  registerForm,
  setRegisterForm,
  heroNotice,
  heroNoticeTone,
  authError,
  authMessage,
  setAuthMessage,
  handleLogin,
  handleRegister,
  handleLogout,
  openProfileWindow
}) {
  return (
    <section className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-950/20 shadow-[0_32px_80px_rgba(2,15,30,0.5)] backdrop-blur-2xl">
      <div className="grid gap-8 p-6 lg:grid-cols-[1.35fr_0.95fr] lg:p-8">
        <div className="rounded-[2rem] bg-[linear-gradient(135deg,_rgba(10,30,90,0.92),_rgba(3,105,161,0.85),_rgba(14,165,233,0.50))] ring-1 ring-white/20 p-8 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
          <div className="mb-8 flex flex-wrap items-center gap-5">
            <div className="group relative overflow-hidden rounded-[1.8rem] border border-white/25 shadow-[0_8px_32px_rgba(3,60,120,0.5),inset_0_1px_0_rgba(255,255,255,0.3)] transition duration-300 hover:shadow-[0_12px_40px_rgba(3,60,120,0.65),inset_0_1px_0_rgba(255,255,255,0.4)] w-28 h-28 shrink-0">
              <img
                src="/images/logo-isla-palma-clean.png"
                alt="Logo del Hotel Isla Palma"
                className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.45em] text-cyan-100">Hotel Isla Palma</p>
              <h1 className="text-4xl font-semibold leading-tight md:text-5xl">Hotel Isla Palma</h1>
              <p className="mt-3 max-w-2xl text-lg text-cyan-50/90">Reservas, tours a las islas y experiencia gastronomica conectadas al backend real del sistema.</p>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-[1.7rem] border border-white/15 bg-white/10 p-5">
              <p className="text-xs uppercase tracking-[0.4em] text-cyan-100">Experiencia digital del hotel</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight">Consulta, reserva y organiza tu estadia en un solo recorrido.</h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-cyan-50/90">
                El sistema integra habitaciones, tours, gastronomia, seguimiento de reservas e ingreso de usuarios
                con una interfaz enfocada en rapidez, claridad y ambientacion costera.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                {['Pago 50% o 100%', 'Disponibilidad en tiempo real', 'Atencion 24/7'].map((tag) => (
                  <span key={tag} className="rounded-full border border-cyan-100/20 bg-white/10 px-4 py-2 text-sm text-cyan-50">{tag}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {[
                'Llegada sencilla',
                'Tours organizados',
                'Servicio frente al mar',
                user ? `Sesion activa: ${user.fullName}` : 'Acceso rapido para huespedes'
              ].map((tag) => (
                <span key={tag} className="rounded-full bg-white/14 px-4 py-2 text-sm text-white">{tag}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-md p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
          <div className="flex items-center justify-between gap-3">
            <div className="grid flex-1 gap-3 sm:grid-cols-2">
              <QuickPill icon={CalendarDays} text="Check-in 3:00 p.m." className="bg-white/10 text-white border-white/10" />
              <QuickPill icon={CalendarDays} text="Check-out 12:00 m." className="bg-white/10 text-white border-white/10" />
            </div>
            <div ref={profileMenuRef} className="relative shrink-0">
              <button
                type="button"
                onClick={() => setProfileMenuOpen((current) => !current)}
                className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-sky-200 bg-white text-cyan-700 shadow-sm transition hover:border-cyan-300 hover:bg-cyan-50"
                aria-label={user ? user.fullName : 'Perfil'}
              >
                <CircleUserRound className="h-5 w-5" />
              </button>
              {profileMenuOpen ? (
                <div className="absolute right-0 top-[calc(100%+12px)] z-30 w-52 overflow-hidden rounded-[1.1rem] border border-sky-100 bg-white p-2 shadow-[0_18px_45px_rgba(7,36,48,0.18)]">
                  <div className="rounded-[0.9rem] bg-slate-50 px-3 py-2">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-cyan-700">{user ? 'Sesion activa' : 'Acceso'}</p>
                    <p className="mt-1 truncate text-sm font-semibold text-slate-900">{user ? user.fullName : 'Perfil del huesped'}</p>
                  </div>
                  {user ? (
                    <div className="mt-2 space-y-2">
                      <button type="button" onClick={openProfileWindow}
                        className="flex w-full cursor-pointer items-center justify-between rounded-[0.9rem] bg-cyan-700 px-3 py-2.5 text-sm font-medium text-white transition hover:bg-cyan-800">
                        <span>Ver mi perfil</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                      <button type="button" onClick={handleLogout}
                        className="flex w-full cursor-pointer items-center justify-center rounded-[0.9rem] border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:border-cyan-300 hover:text-cyan-700">
                        Cerrar sesion
                      </button>
                    </div>
                  ) : (
                    <button type="button"
                      onClick={() => { setProfileMenuOpen(false); setHeroAuthOpen(true); setAuthMode('login') }}
                      className="mt-2 flex w-full cursor-pointer items-center justify-between rounded-[0.9rem] bg-cyan-700 px-3 py-2.5 text-sm font-medium text-white transition hover:bg-cyan-800">
                      <span>Iniciar sesion</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ) : null}
            </div>
          </div>

          <div className="relative rounded-[1.8rem] border border-white/10 bg-[#02243d]/60 backdrop-blur-xl p-6">
            <div className="mb-4">
              <p className="text-xs uppercase tracking-[0.38em] text-cyan-300">Servicios del sistema</p>
              <h3 className="mt-2 text-2xl font-semibold text-white">Accesos principales</h3>
            </div>

            {!heroAuthOpen && heroNotice ? <Alert tone={heroNoticeTone}>{heroNotice}</Alert> : null}

            <div className="grid gap-3 md:grid-cols-2">
              {headerModules.map((item) => {
                if (item.id === 'admin') {
                  return (
                    <a key={item.title} href="/admin"
                      className="group cursor-pointer rounded-[1.4rem] border border-white/10 bg-white/5 p-4 text-left transition hover:-translate-y-1 hover:border-cyan-400 hover:bg-white/10 hover:shadow-[0_16px_32px_rgba(2,132,199,0.2)] md:col-span-2">
                      <div className="flex flex-col items-start gap-3">
                        <div className="rounded-[1rem] bg-cyan-950/50 p-3 text-cyan-400 ring-1 ring-cyan-500/30 transition group-hover:bg-cyan-500 group-hover:text-white">
                          <item.icon className="h-5 w-5" />
                        </div>
                        <div className="w-full">
                          <h4 className="text-base font-semibold text-white">{item.title}</h4>
                          <p className="mt-1 text-sm leading-5 text-slate-300">{item.text}</p>
                        </div>
                      </div>
                    </a>
                  )
                }
                return (
                  <button key={item.title} type="button"
                    onClick={() => { if (item.id === 'auth') { setHeroAuthOpen(true); setAuthMode('login') } }}
                    className={`group rounded-[1.4rem] border border-white/10 bg-white/5 p-4 text-left transition hover:-translate-y-1 hover:border-cyan-400 hover:bg-white/10 hover:shadow-[0_16px_32px_rgba(2,132,199,0.2)] ${item.id === 'auth' ? 'cursor-pointer' : ''}`}>
                    <div className="flex flex-col items-start gap-3">
                      <div className="rounded-[1rem] bg-cyan-950/50 p-3 text-cyan-400 ring-1 ring-cyan-500/30 transition group-hover:bg-cyan-500 group-hover:text-white">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div className="w-full">
                        <h4 className="text-base font-semibold text-white">{item.id === 'auth' ? 'Inicio de sesión' : item.title}</h4>
                        <p className="mt-1 text-sm leading-5 text-slate-300">{item.text}</p>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {heroAuthOpen ? (
              <div className="absolute inset-0 z-20 overflow-hidden rounded-[1.8rem] bg-[#031024] border border-cyan-500/20 p-6 shadow-[0_32px_80px_rgba(2,15,30,0.9)] flex flex-col">
                <div className="mb-5 flex items-start justify-between gap-3 border-b border-cyan-900/50 pb-4">
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-cyan-400/80">Acceso del huésped</p>
                    <h4 className="mt-1 text-2xl font-bold tracking-tight text-white">
                      {authMode === 'login' ? 'Ingresa a tu cuenta' : 'Únete al hotel'}
                    </h4>
                  </div>
                  <button type="button" onClick={() => setHeroAuthOpen(false)}
                    className="shrink-0 rounded-full border border-cyan-500/30 text-cyan-300 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition hover:bg-cyan-500/10 hover:text-cyan-100">
                    Cerrar
                  </button>
                </div>
                <div className="mb-6 flex items-center rounded-full border border-cyan-900/60 bg-[#020b18] p-1 shadow-inner">
                  {[{ id: 'login', label: 'Iniciar sesión' }, { id: 'register', label: 'Registrarse' }].map((tab) => (
                    <button key={tab.id} type="button" onClick={() => setAuthMode(tab.id)}
                      className={`flex-1 cursor-pointer rounded-full px-4 py-2 text-sm font-bold transition ${authMode === tab.id ? 'bg-[linear-gradient(135deg,_#06b6d4_0%,_#0284c7_100%)] text-white shadow-md' : 'text-cyan-200/60 hover:text-cyan-100 hover:bg-white/5'}`}>
                      {tab.label}
                    </button>
                  ))}
                </div>
                <div className="min-h-0 flex-1 overflow-y-auto pr-2">
                  {authError ? <div className="mb-4 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-200">{authError}</div> : null}
                  {authMessage ? <div className="mb-4 rounded-xl border border-cyan-400/40 bg-cyan-400/10 p-3 text-sm text-cyan-100">{authMessage}</div> : null}
                  {authMode === 'login' ? (
                    <form className="space-y-4" onSubmit={handleLogin}>
                      <Field dark label="Correo" icon={Mail} value={loginForm.email} onChange={(v) => setLoginForm((c) => ({ ...c, email: v }))} />
                      <Field dark label="Contraseña" icon={Lock} type="password" value={loginForm.password} onChange={(v) => setLoginForm((c) => ({ ...c, password: v }))} />
                      <button className="mt-4 w-full cursor-pointer rounded-full bg-[linear-gradient(135deg,_#06b6d4_0%,_#0284c7_100%)] shadow-lg shadow-cyan-500/20 px-4 py-3 text-sm font-bold text-white transition hover:opacity-90">
                        ENTRAR A MI CUENTA
                      </button>
                    </form>
                  ) : (
                    <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleRegister}>
                      <Field dark label="Nombre" icon={User} value={registerForm.name} onChange={(v) => setRegisterForm((c) => ({ ...c, name: v }))} />
                      <Field dark label="Documento" icon={FileText} value={registerForm.document} onChange={(v) => setRegisterForm((c) => ({ ...c, document: v }))} />
                      <Field dark label="Correo" icon={Mail} value={registerForm.email} onChange={(v) => setRegisterForm((c) => ({ ...c, email: v }))} />
                      <Field dark label="Teléfono" icon={Phone} value={registerForm.phone} onChange={(v) => setRegisterForm((c) => ({ ...c, phone: v }))} />
                      <Field dark label="Ciudad" icon={MapPin} value={registerForm.city} onChange={(v) => setRegisterForm((c) => ({ ...c, city: v }))} />
                      <Field dark label="Contraseña" icon={Lock} type="password" value={registerForm.password} onChange={(v) => setRegisterForm((c) => ({ ...c, password: v }))} />
                      <div className="mt-2 sm:col-span-2">
                        <button className="w-full cursor-pointer rounded-full bg-[linear-gradient(135deg,_#06b6d4_0%,_#0284c7_100%)] shadow-lg shadow-cyan-500/20 px-4 py-3 text-sm font-bold text-white transition hover:opacity-90">
                          CREAR CUENTA
                        </button>
                      </div>
                    </form>
                  )}
                  {authMode === 'login' && (
                    <div className="mt-6 text-center">
                      <button type="button"
                        onClick={() => setAuthMessage('Recuperación de contraseña disponible en la siguiente fase del sistema.')}
                        className="cursor-pointer text-xs font-semibold tracking-wide text-cyan-400 underline decoration-cyan-400/40 underline-offset-4 transition hover:decoration-cyan-400">
                        ¿OLVIDASTE TU CONTRASEÑA?
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
