import {
  BedDouble,
  BedSingle,
  CircleUserRound,
  Coffee,
  DoorClosed,
  KeyRound,
  Sailboat,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

export const roomImageMap = {
  'Habitacion Estandar': '/images/room-estandar.jpg',
  'Suite Familiar': '/images/room-suite.jpg',
  'Habitacion Premium': '/images/room-premium.jpg',
}

export const tourImageMap = {
  'Tour a Islote': '/images/tour-islote.jpg',
  'Tour a Mucura': '/images/tour-mucura.jpg',
  'Tour a Tintipan': '/images/tour-tintipan.jpg',
  'Tour a Isla Palma': '/images/tour-isla-palma.jpg',
  'Ruta combinada entre islas': '/images/tour-circuito.jpg',
}

export const gastronomyItems = [
  {
    title: 'Desayuno costero',
    time: '7:00 a. m. - 10:00 a. m.',
    description: 'Frutas frescas, cafe, huevos al gusto y pan artesanal frente al mar.',
    image: '/images/gastronomia-desayuno.webp',
  },
  {
    title: 'Plato regional del dia',
    time: '12:00 m. - 3:00 p. m.',
    description: 'Cocina local con arroz de coco, pescado fresco y sabores del Golfo.',
    image: '/images/gastronomia-plato.webp',
  },
  {
    title: 'Bar de terraza',
    time: '4:00 p. m. - 10:00 p. m.',
    description: 'Cocteles, bebidas frias y snacks ligeros para cerrar la jornada.',
    image: '/images/gastronomia-bebidas.jpg',
  },
]

export const roomShowcaseItems = [
  {
    id: 'estandar',
    title: 'Habitacion Estandar',
    image: '/images/room-estandar.jpg',
    capacity: '2 huespedes',
    perks: ['Wi-Fi', 'Aire acondicionado'],
    description: 'Ideal para parejas o viajeros individuales que desean una estancia comoda cerca del mar.',
    priceLabel: '$180.000 / noche',
  },
  {
    id: 'suite',
    title: 'Suite Familiar',
    image: '/images/room-suite.jpg',
    capacity: '4 huespedes',
    perks: ['Desayuno incluido', 'Balcon'],
    description: 'Pensada para familias que necesitan amplitud, almacenamiento y una zona extra de descanso.',
    priceLabel: '$320.000 / noche',
  },
  {
    id: 'premium',
    title: 'Habitacion Premium',
    image: '/images/room-premium.jpg',
    capacity: '3 huespedes',
    perks: ['Vista al mar', 'Minibar'],
    description: 'Opcion superior para clientes que buscan una experiencia visual mas exclusiva y mayor confort.',
    priceLabel: '$280.000 / noche',
  },
]

export const roomDetailMap = {
  'Habitacion Estandar': [
    { id: 'E-101', floor: 'Piso 1', capacity: '2 huespedes', view: 'Vista al jardin', status: 'Disponible', icon: BedSingle },
    { id: 'E-102', floor: 'Piso 1', capacity: '2 huespedes', view: 'Cerca de piscina', status: 'Disponible', icon: DoorClosed },
    { id: 'E-103', floor: 'Piso 1', capacity: '2 huespedes', view: 'Vista interior', status: 'Disponible', icon: BedSingle },
    { id: 'E-104', floor: 'Piso 2', capacity: '2 huespedes', view: 'Vista lateral', status: 'Disponible', icon: DoorClosed },
    { id: 'E-105', floor: 'Piso 2', capacity: '2 huespedes', view: 'Vista al jardin', status: 'Disponible', icon: BedSingle },
    { id: 'E-106', floor: 'Piso 2', capacity: '2 huespedes', view: 'Vista lateral', status: 'Reservada', icon: KeyRound },
    { id: 'E-107', floor: 'Piso 3', capacity: '2 huespedes', view: 'Cerca de pasillo', status: 'Mantenimiento', icon: KeyRound },
    { id: 'E-108', floor: 'Piso 3', capacity: '2 huespedes', view: 'Vista interior', status: 'Reservada', icon: KeyRound },
    { id: 'E-109', floor: 'Piso 3', capacity: '2 huespedes', view: 'Vista al jardin', status: 'Reservada', icon: DoorClosed },
    { id: 'E-110', floor: 'Piso 4', capacity: '2 huespedes', view: 'Vista al jardin', status: 'Reservada', icon: BedSingle },
  ],
  'Suite Familiar': [
    { id: 'SF-201', floor: 'Piso 2', capacity: '4 huespedes', view: 'Balcon interior', status: 'Disponible', icon: BedDouble },
    { id: 'SF-202', floor: 'Piso 2', capacity: '4 huespedes', view: 'Vista al mar', status: 'Disponible', icon: Sparkles },
    { id: 'SF-203', floor: 'Piso 2', capacity: '4 huespedes', view: 'Vista al mar parcial', status: 'Disponible', icon: CircleUserRound },
    { id: 'SF-204', floor: 'Piso 3', capacity: '4 huespedes', view: 'Balcon interior', status: 'Disponible', icon: BedDouble },
    { id: 'SF-205', floor: 'Piso 3', capacity: '4 huespedes', view: 'Vista al mar', status: 'Disponible', icon: Sparkles },
    { id: 'SF-206', floor: 'Piso 3', capacity: '4 huespedes', view: 'Balcon lateral', status: 'Reservada', icon: BedDouble },
    { id: 'SF-207', floor: 'Piso 4', capacity: '4 huespedes', view: 'Vista a piscina', status: 'Reservada', icon: CircleUserRound },
    { id: 'SF-208', floor: 'Piso 4', capacity: '4 huespedes', view: 'Balcon gigante', status: 'Mantenimiento', icon: Sparkles },
    { id: 'SF-209', floor: 'Piso 4', capacity: '4 huespedes', view: 'Esquinera', status: 'Reservada', icon: DoorClosed },
    { id: 'SF-210', floor: 'Piso 5', capacity: '4 huespedes', view: 'Vista al mar exclusiva', status: 'Reservada', icon: BedDouble },
  ],
  'Habitacion Premium': [
    { id: 'P-301', floor: 'Piso 3', capacity: '3 huespedes', view: 'Vista frontal al mar', status: 'Disponible', icon: BedDouble },
    { id: 'P-302', floor: 'Piso 3', capacity: '3 huespedes', view: 'Zona tranquila', status: 'Disponible', icon: DoorClosed },
    { id: 'P-303', floor: 'Piso 4', capacity: '3 huespedes', view: 'Vista a palmeras', status: 'Disponible', icon: Sparkles },
    { id: 'P-304', floor: 'Piso 4', capacity: '3 huespedes', view: 'Terraza amplia', status: 'Disponible', icon: BedDouble },
    { id: 'P-305', floor: 'Piso 5', capacity: '3 huespedes', view: 'Vista frontal al mar superior', status: 'Disponible', icon: BedDouble },
    { id: 'P-306', floor: 'Piso 5', capacity: '3 huespedes', view: 'Terraza privada', status: 'Mantenimiento', icon: KeyRound },
    { id: 'P-307', floor: 'Piso 5', capacity: '3 huespedes', view: 'Esquinera de lujo', status: 'Reservada', icon: Sparkles },
    { id: 'P-308', floor: 'Piso 6', capacity: '3 huespedes', view: 'Panoramica', status: 'Reservada', icon: CircleUserRound },
    { id: 'P-309', floor: 'Piso 6', capacity: '3 huespedes', view: 'Frente al hotel', status: 'Reservada', icon: BedDouble },
    { id: 'P-310', floor: 'Piso 6', capacity: '3 huespedes', view: 'Oceano directo', status: 'Reservada', icon: DoorClosed },
  ],
}

export const tourCarouselItems = [
  {
    id: 'islote',
    title: 'Tour a Islote',
    route: 'Muelle del hotel a Islote',
    departure: '8:00 a. m.',
    returnTime: '4:30 p. m.',
    seats: 8,
    status: 'Activo',
    image: '/images/tour-islote.jpg',
  },
  {
    id: 'mucura',
    title: 'Tour a Mucura',
    route: 'Salida maritima a Mucura',
    departure: '7:30 a. m.',
    returnTime: '5:00 p. m.',
    seats: 5,
    status: 'Activo',
    image: '/images/tour-mucura.jpg',
  },
  {
    id: 'tintipan',
    title: 'Tour a Tintipan',
    route: 'Transfer panoramico a Tintipan',
    departure: '8:15 a. m.',
    returnTime: '4:45 p. m.',
    seats: 0,
    status: 'Inactivo',
    image: '/images/tour-tintipan.jpg',
  },
  {
    id: 'palma',
    title: 'Tour a Isla Palma',
    route: 'Excursion a Isla Palma',
    departure: '9:00 a. m.',
    returnTime: '5:30 p. m.',
    seats: 6,
    status: 'Activo',
    image: '/images/tour-isla-palma.jpg',
  },
  {
    id: 'circuito',
    title: 'Ruta combinada',
    route: 'Circuito entre islas',
    departure: '8:45 a. m.',
    returnTime: '5:15 p. m.',
    seats: 2,
    status: 'Activo',
    image: '/images/tour-circuito.jpg',
  },
]

export const serviceItems = [
  { icon: ShieldCheck, title: 'Atencion personalizada', text: 'Recepcion, acompanamiento y ayuda durante toda la estadia.' },
  { icon: Sailboat, title: 'Tours y transporte', text: 'Salidas maritimas con cupos reales y seleccion directa del paseo.' },
  { icon: Coffee, title: 'Experiencia gastronomica', text: 'Desayunos, platos regionales y bebidas con ambientacion costera.' },
  { icon: Sparkles, title: 'Reserva flexible', text: 'Anticipo del 50% o pago total para habitaciones y tours.' },
]

export const headerModules = [
  { id: 'auth', icon: CircleUserRound, title: 'Inicio de sesion', text: 'Ingreso del huesped para consultar su cuenta y reservas.' },
  { id: 'rooms', icon: BedDouble, title: 'Habitaciones', text: 'Consulta disponibilidad, tarifa y reserva con pago parcial.' },
  { id: 'tours', icon: Sailboat, title: 'Salidas turisticas', text: 'Tours maritimos con seleccion directa y cupos visibles.' },
  { id: 'food', icon: Coffee, title: 'Gastronomia', text: 'Desayunos, platos regionales y bebidas para complementar la estancia.' },
  { id: 'admin', icon: ShieldCheck, title: 'Acceso administrativo', text: 'Ingreso interno para personal autorizado del hotel.' },
]

export const roomGuestOptions = ['1 huesped', '2 huespedes', '3 huespedes', '4 huespedes']
export const tourGuestOptions = ['1 persona', '2 personas', '3 personas', '4 personas']
export const paymentOptions = ['50', '100']
export const paymentMethods = ['Tarjeta', 'PSE', 'Transferencia']

export const initialRegisterForm = {
  name: '',
  document: '',
  email: '',
  phone: '',
  city: '',
  password: '',
}

export const initialLoginForm = {
  email: '',
  password: '',
}

export const initialRoomForm = {
  nombre: '',
  correo: '',
  entrada: '',
  salida: '',
  habitacion: '',
  huespedes: '1 huesped',
  mensaje: '',
  payment_option: '50',
  payment_method: 'Tarjeta',
}

export const initialTourForm = {
  'tour-seleccionado': '',
  'tour-nombre': '',
  'tour-correo': '',
  'tour-fecha': '',
  'tour-personas': '1 persona',
  'tour-observaciones': '',
  payment_option: '50',
  payment_method: 'Tarjeta',
}
