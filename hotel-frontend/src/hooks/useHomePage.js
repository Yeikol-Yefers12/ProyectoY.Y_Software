'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { USER_STORAGE_KEY } from '../constants/storage'
import {
  initialLoginForm,
  initialRegisterForm,
  initialRoomForm,
  initialTourForm,
  roomDetailMap,
  roomShowcaseItems,
  serviceItems,
  tourCarouselItems,
} from '../data/homeData'
import { fetchAccountByEmail } from '../services/accountService'
import { loginUser, registerUser } from '../services/authService'
import { fetchCatalog } from '../services/catalogService'
import { createRoomReservation, createTourReservation } from '../services/reservationService'
import { isValidEmail } from '../utils/validators'
import { useAutoClear } from './useAutoClear'

export function useHomePage() {
  const profileMenuRef = useRef(null)
  const [catalog, setCatalog] = useState({ rooms: [], tours: [] })
  const [catalogMessage, setCatalogMessage] = useState('')
  const [heroNotice, setHeroNotice] = useState('')
  const [heroNoticeTone, setHeroNoticeTone] = useState('success')
  const [authMode, setAuthMode] = useState('login')
  const [loginForm, setLoginForm] = useState(initialLoginForm)
  const [registerForm, setRegisterForm] = useState(initialRegisterForm)
  const [authMessage, setAuthMessage] = useState('')
  const [authError, setAuthError] = useState('')
  const [user, setUser] = useState(null)
  const [account, setAccount] = useState(null)
  const [roomForm, setRoomForm] = useState(initialRoomForm)
  const [tourForm, setTourForm] = useState(initialTourForm)
  const [gastronomyMessage, setGastronomyMessage] = useState('')
  const [gastronomyError, setGastronomyError] = useState('')
  const [roomMessage, setRoomMessage] = useState('')
  const [roomError, setRoomError] = useState('')
  const [tourMessage, setTourMessage] = useState('')
  const [tourError, setTourError] = useState('')
  const [tourIndex, setTourIndex] = useState(0)
  const [roomModalType, setRoomModalType] = useState('')
  const [heroAuthOpen, setHeroAuthOpen] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)

  useEffect(() => {
    loadCatalog()
    const storedUser = localStorage.getItem(USER_STORAGE_KEY)
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser)
      setUser(parsedUser)
      loadAccount(parsedUser.email)
    }
  }, [])

  useEffect(() => {
    if (user) {
      setRoomForm((current) => ({ ...current, nombre: user.fullName, correo: user.email }))
      setTourForm((current) => ({ ...current, 'tour-nombre': user.fullName, 'tour-correo': user.email }))
      return
    }

    setRoomForm((current) => ({ ...current, nombre: '', correo: '' }))
    setTourForm((current) => ({ ...current, 'tour-nombre': '', 'tour-correo': '' }))
  }, [user])

  useEffect(() => {
    const timer = setInterval(() => {
      setTourIndex((current) => (current + 1) % tourCarouselItems.length)
    }, 4200)

    return () => clearInterval(timer)
  }, [])

  useAutoClear(heroNotice, setHeroNotice)
  useAutoClear(authMessage, setAuthMessage)
  useAutoClear(authError, setAuthError)

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setProfileMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const selectedRoom = useMemo(
    () => catalog.rooms.find((room) => room.name === roomForm.habitacion),
    [catalog.rooms, roomForm.habitacion],
  )

  const selectedTour = useMemo(
    () => catalog.tours.find((tour) => tour.name === tourForm['tour-seleccionado']),
    [catalog.tours, tourForm],
  )
  
  const visibleTours = useMemo(() => {
    return Array.from({ length: 3 }, (_, offset) => {
      const index = (tourIndex + offset) % tourCarouselItems.length
      return tourCarouselItems[index]
    })
  }, [tourIndex])
  
  const hasActiveStay = useMemo(() => Boolean(user && account?.roomReservations?.length), [user, account])

  const roomModalItems = roomModalType ? roomDetailMap[roomModalType] || [] : []

  async function loadCatalog() {
    try {
      const payload = await fetchCatalog()
      setCatalog(payload)
      setCatalogMessage('')
    } catch (error) {
      setCatalogMessage(error.message)
    }
  }

  async function loadAccount(email) {
    try {
      const payload = await fetchAccountByEmail(email)
      setAccount(payload)
    } catch {
      setAccount(null)
    }
  }

  async function handleLogin(event) {
    event.preventDefault()
    setAuthError('')
    setAuthMessage('')

    if (!isValidEmail(loginForm.email) || !loginForm.password.trim()) {
      setAuthError('Ingresa un correo valido y tu contrasena.')
      return
    }

    try {
      const payload = await loginUser(loginForm)

      setUser(payload.user)
      setAccount(null)
      setAuthMessage(payload.message)
      setHeroNotice(payload.message)
      setHeroNoticeTone('success')
      setLoginForm(initialLoginForm)
      setHeroAuthOpen(false)
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(payload.user))
      await loadAccount(payload.user.email)
    } catch (error) {
      setAuthError(error.message)
    }
  }

  async function handleRegister(event) {
    event.preventDefault()
    setAuthError('')
    setAuthMessage('')

    if (
      !registerForm.name.trim() ||
      !registerForm.document.trim() ||
      !registerForm.phone.trim() ||
      !registerForm.city.trim() ||
      !isValidEmail(registerForm.email) ||
      registerForm.password.trim().length < 6
    ) {
      setAuthError('Completa el formulario con datos validos. La contrasena debe tener minimo 6 caracteres.')
      return
    }

    try {
      const payload = await registerUser(registerForm)
      setAuthMessage(payload.message)
      setHeroNotice('')
      setLoginForm((current) => ({ ...current, email: registerForm.email, password: '' }))
      setRegisterForm(initialRegisterForm)
      setAuthMode('login')
    } catch (error) {
      setAuthError(error.message)
    }
  }

  async function handleRoomReservation(event) {
    event.preventDefault()
    setRoomError('')
    setRoomMessage('')

    if (!roomForm.nombre.trim() || !isValidEmail(roomForm.correo) || !roomForm.entrada || !roomForm.salida || !roomForm.habitacion) {
      setRoomError('Completa los datos obligatorios de la reserva de habitacion.')
      return
    }

    if (new Date(roomForm.salida) <= new Date(roomForm.entrada)) {
      setRoomError('La fecha de salida debe ser posterior a la de entrada.')
      return
    }

    try {
      const payload = await createRoomReservation(roomForm)
      setRoomMessage(payload.message)
      setRoomForm((current) => ({
        ...initialRoomForm,
        nombre: user?.fullName || '',
        correo: user?.email || '',
        payment_option: current.payment_option,
        payment_method: current.payment_method,
      }))
      await loadCatalog()
      if (user?.email) await loadAccount(user.email)
    } catch (error) {
      setRoomError(error.message)
    }
  }

  async function handleTourReservation(event) {
    event.preventDefault()
    setTourError('')
    setTourMessage('')

    if (
      !tourForm['tour-seleccionado'] ||
      !tourForm['tour-nombre'].trim() ||
      !isValidEmail(tourForm['tour-correo']) ||
      !tourForm['tour-fecha']
    ) {
      setTourError('Completa los datos obligatorios de la reserva de tour.')
      return
    }

    try {
      const payload = await createTourReservation(tourForm)
      setTourMessage(payload.message)
      setTourForm((current) => ({
        ...initialTourForm,
        'tour-nombre': user?.fullName || '',
        'tour-correo': user?.email || '',
        payment_option: current.payment_option,
        payment_method: current.payment_method,
      }))
      await loadCatalog()
      if (user?.email) await loadAccount(user.email)
    } catch (error) {
      setTourError(error.message)
    }
  }

  function handleLogout() {
    localStorage.removeItem(USER_STORAGE_KEY)
    setUser(null)
    setAccount(null)
    setAuthMessage('Sesion cerrada correctamente.')
    setAuthError('')
    setHeroNotice('Sesion cerrada correctamente.')
    setHeroNoticeTone('success')
    setProfileMenuOpen(false)
  }

  function openProfileWindow() {
    setProfileMenuOpen(false)
    window.location.href = '/perfil'
  }

  function moveTours(direction) {
    setTourIndex((current) => (current + direction + tourCarouselItems.length) % tourCarouselItems.length)
  }

  function handleGastronomyReserve(itemTitle) {
    setGastronomyError('')
    setGastronomyMessage('')

    if (!user) {
      setGastronomyError('Inicia sesion para apartar servicios gastronomicos del hotel.')
      return
    }

    if (!hasActiveStay) {
      setGastronomyError('Este servicio solo se puede apartar si tienes una estadia activa en el hotel.')
      return
    }

    setGastronomyMessage(`${itemTitle} apartado correctamente para tu estancia.`)
  }

  return {
    profileMenuRef,
    user,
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
    openProfileWindow,
    visibleTours,
    moveTours,
    tourForm,
    setTourForm,
    roomShowcaseItems,
    roomModalType,
    setRoomModalType,
    roomForm,
    setRoomForm,
    hasActiveStay,
    gastronomyError,
    gastronomyMessage,
    handleGastronomyReserve,
    roomModalItems
  }
}
