'use client'
import { useHomePage } from '../hooks/useHomePage'

// UI Components
import { Badge } from '../components/ui/Badge'
import { Alert } from '../components/ui/Alert'
import { QuickPill } from '../components/ui/QuickPill'
import { Field, SelectField, TextAreaField } from '../components/ui/FormFields'

import { HeroSection } from '../components/home/HeroSection'
import { RoomModal } from '../components/home/RoomModal'
import { ToursSection } from '../components/home/ToursSection'
import { GastronomySection } from '../components/home/GastronomySection'
import { RoomsSection } from '../components/home/RoomsSection'
import { ExtraFeaturesSection } from '../components/home/ExtraFeaturesSection'

import { serviceItems } from '../data/homeData'

function HomePage() {
  const hooks = useHomePage()

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0a1e5e] via-[#02243d] to-[#020617] text-slate-50 selection:bg-sky-500/30">
      <main className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 md:px-6 lg:px-8">
        <HeroSection
          user={hooks.user}
          profileMenuRef={hooks.profileMenuRef}
          profileMenuOpen={hooks.profileMenuOpen}
          setProfileMenuOpen={hooks.setProfileMenuOpen}
          heroAuthOpen={hooks.heroAuthOpen}
          setHeroAuthOpen={hooks.setHeroAuthOpen}
          authMode={hooks.authMode}
          setAuthMode={hooks.setAuthMode}
          loginForm={hooks.loginForm}
          setLoginForm={hooks.setLoginForm}
          registerForm={hooks.registerForm}
          setRegisterForm={hooks.setRegisterForm}
          heroNotice={hooks.heroNotice}
          heroNoticeTone={hooks.heroNoticeTone}
          authError={hooks.authError}
          authMessage={hooks.authMessage}
          setAuthMessage={hooks.setAuthMessage}
          handleLogin={hooks.handleLogin}
          handleRegister={hooks.handleRegister}
          handleLogout={hooks.handleLogout}
          openProfileWindow={hooks.openProfileWindow}
        />

        <ToursSection
          visibleTours={hooks.visibleTours}
          selectedTourTitle={hooks.tourForm['tour-seleccionado']}
          onMoveTours={hooks.moveTours}
          onSelectTour={(title) => hooks.setTourForm((current) => ({ ...current, 'tour-seleccionado': title }))}
        />

        <RoomsSection 
          items={hooks.roomShowcaseItems} 
          onOpenModal={hooks.setRoomModalType} 
          onSelectRoom={(title) => hooks.setRoomForm((current) => ({ ...current, habitacion: title }))} 
        />

        <section className="grid gap-8 lg:grid-cols-2">
          <section className="flex flex-col h-full rounded-[2.5rem] border border-white/10 bg-[#0a1a3a]/50 p-6 text-white shadow-[0_32px_80px_rgba(2,15,30,0.5)] backdrop-blur-xl">
            <p className="mb-2 text-xs uppercase tracking-[0.45em] text-cyan-300">Hospitalidad</p>
            <h2 className="text-3xl font-semibold">Servicios premium</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
              Beneficios clave para que la estancia, la movilidad y la atención del huésped se sientan mas completas.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 flex-1">
              {serviceItems.map((item) => (
                <div key={item.title} className="flex flex-col justify-between rounded-[1.8rem] border border-cyan-800/30 bg-[#031525]/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:bg-cyan-900/30 hover:shadow-[0_10px_30px_rgba(6,182,212,0.15)] shadow-inner backdrop-blur-md">
                   <div className="mb-4 flex items-center justify-center h-14 w-14 rounded-2xl bg-cyan-950/80 border border-cyan-800/50 text-cyan-400">
                     <item.icon className="h-7 w-7 drop-shadow-md" />
                   </div>
                   <div className="mt-auto">
                     <h3 className="text-xl font-bold text-white drop-shadow-sm">{item.title}</h3>
                     <p className="mt-2 text-[13px] leading-relaxed text-slate-300">{item.text}</p>
                   </div>
                </div>
              ))}
            </div>
          </section>

          <GastronomySection
            hasActiveStay={hooks.hasActiveStay}
            error={hooks.gastronomyError}
            message={hooks.gastronomyMessage}
            onReserve={hooks.handleGastronomyReserve}
          />
        </section>

        <RoomModal
          roomModalType={hooks.roomModalType}
          setRoomModalType={hooks.setRoomModalType}
          roomModalItems={hooks.roomModalItems}
          setRoomForm={hooks.setRoomForm}
        />

        <ExtraFeaturesSection />
      </main>
    </div>
  )
}

export default HomePage
