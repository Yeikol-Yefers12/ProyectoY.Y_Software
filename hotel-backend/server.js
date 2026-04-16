const express = require("express");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const sqlite3 = require("sqlite3").verbose();

const app = express();
const PORT = Number(process.env.PORT || 3001);

const ROOT_DIR = path.join(__dirname, "..");
const DATA_DIR = path.join(__dirname, "data");
const DB_PATH = path.join(DATA_DIR, "hotel-full.db");

fs.mkdirSync(DATA_DIR, { recursive: true });

const db = new sqlite3.Database(DB_PATH);

const DEFAULT_ROOM_TYPES = [
  { name: "Habitacion Estandar", total_units: 5, available_units: 5, price: 180000, active: 1 },
  { name: "Suite Familiar", total_units: 2, available_units: 2, price: 320000, active: 1 },
  { name: "Habitacion Premium", total_units: 3, available_units: 3, price: 280000, active: 1 }
];

const DEFAULT_TOURS = [
  { name: "Tour a Islote", route_label: "Muelle del hotel a Islote", departure_time: "8:00 a. m.", return_time: "4:30 p. m.", available_slots: 8, price: 90000, active: 1 },
  { name: "Tour a Mucura", route_label: "Salida maritima a Mucura", departure_time: "7:30 a. m.", return_time: "5:00 p. m.", available_slots: 5, price: 120000, active: 1 },
  { name: "Tour a Tintipan", route_label: "Transfer panoramico a Tintipan", departure_time: "8:15 a. m.", return_time: "4:45 p. m.", available_slots: 0, price: 95000, active: 0 },
  { name: "Tour a Isla Palma", route_label: "Excursion a Isla Palma", departure_time: "9:00 a. m.", return_time: "5:30 p. m.", available_slots: 6, price: 110000, active: 1 },
  { name: "Ruta combinada entre islas", route_label: "Circuito entre islas", departure_time: "8:45 a. m.", return_time: "5:15 p. m.", available_slots: 2, price: 150000, active: 1 }
];

function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function onRun(error) {
      if (error) {
        reject(error);
        return;
      }
      resolve(this);
    });
  });
}

function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (error, row) => {
      if (error) {
        reject(error);
        return;
      }
      resolve(row);
    });
  });
}

function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (error, rows) => {
      if (error) {
        reject(error);
        return;
      }
      resolve(rows);
    });
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
}

function isValidDateRange(startDate, endDate) {
  if (!startDate || !endDate) return false;
  return new Date(startDate).getTime() < new Date(endDate).getTime();
}

function parsePartySize(value) {
  const match = String(value || "").match(/\d+/);
  return match ? Number(match[0]) : 1;
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password, storedPassword) {
  const [salt, savedHash] = String(storedPassword || "").split(":");
  if (!salt || !savedHash) return false;
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(savedHash, "hex"));
}

function buildPaymentSummary(totalAmount, paymentOption) {
  const total = Number(totalAmount || 0);
  const normalizedOption = String(paymentOption) === "100" ? 100 : 50;
  const amountPaid = Math.round((total * normalizedOption) / 100);
  return {
    totalAmount: total,
    paymentOption: normalizedOption,
    amountPaid,
    paymentStatus: normalizedOption === 100 ? "Pagado completo" : "Anticipo abonado"
  };
}

function sendServerError(response, message) {
  response.status(500).json({ message });
}

async function ensureColumn(tableName, columnName, definition) {
  const columns = await all(`PRAGMA table_info(${tableName})`);
  const exists = columns.some((column) => column.name === columnName);
  if (!exists) {
    await run(`ALTER TABLE ${tableName} ADD COLUMN ${columnName} ${definition}`);
  }
}

async function createSchema() {
  await run(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      document_number TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      phone TEXT NOT NULL,
      city TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await run(`
    CREATE TABLE IF NOT EXISTS room_types (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      total_units INTEGER NOT NULL DEFAULT 0,
      available_units INTEGER NOT NULL DEFAULT 0,
      price INTEGER NOT NULL DEFAULT 0,
      active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await run(`
    CREATE TABLE IF NOT EXISTS tours (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      route_label TEXT NOT NULL,
      departure_time TEXT NOT NULL,
      return_time TEXT NOT NULL,
      available_slots INTEGER NOT NULL DEFAULT 0,
      price INTEGER NOT NULL DEFAULT 0,
      active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await run(`
    CREATE TABLE IF NOT EXISTS room_reservations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      check_in TEXT NOT NULL,
      check_out TEXT NOT NULL,
      room_type TEXT NOT NULL,
      guest_count TEXT NOT NULL,
      notes TEXT DEFAULT '',
      payment_option TEXT DEFAULT '50',
      payment_method TEXT DEFAULT 'Tarjeta',
      total_amount INTEGER DEFAULT 0,
      amount_paid INTEGER DEFAULT 0,
      payment_status TEXT DEFAULT 'Pendiente',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await run(`
    CREATE TABLE IF NOT EXISTS tour_reservations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      selected_tour TEXT NOT NULL,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      tour_date TEXT NOT NULL,
      people_count TEXT NOT NULL,
      notes TEXT DEFAULT '',
      payment_option TEXT DEFAULT '50',
      payment_method TEXT DEFAULT 'Tarjeta',
      total_amount INTEGER DEFAULT 0,
      amount_paid INTEGER DEFAULT 0,
      payment_status TEXT DEFAULT 'Pendiente',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await ensureColumn("room_reservations", "payment_option", "TEXT DEFAULT '50'");
  await ensureColumn("room_reservations", "payment_method", "TEXT DEFAULT 'Tarjeta'");
  await ensureColumn("room_reservations", "total_amount", "INTEGER DEFAULT 0");
  await ensureColumn("room_reservations", "amount_paid", "INTEGER DEFAULT 0");
  await ensureColumn("room_reservations", "payment_status", "TEXT DEFAULT 'Pendiente'");

  await ensureColumn("tour_reservations", "payment_option", "TEXT DEFAULT '50'");
  await ensureColumn("tour_reservations", "payment_method", "TEXT DEFAULT 'Tarjeta'");
  await ensureColumn("tour_reservations", "total_amount", "INTEGER DEFAULT 0");
  await ensureColumn("tour_reservations", "amount_paid", "INTEGER DEFAULT 0");
  await ensureColumn("tour_reservations", "payment_status", "TEXT DEFAULT 'Pendiente'");
}

async function seedData() {
  const adminCount = await get("SELECT COUNT(*) AS total FROM admin_users");
  if (!adminCount.total) {
    await run(
      "INSERT INTO admin_users (full_name, email, password_hash) VALUES (?, ?, ?)",
      ["Administrador Hotel", "admin@hoteldelfines.com", hashPassword("Admin123*")]
    );
  }

  const roomCount = await get("SELECT COUNT(*) AS total FROM room_types");
  if (!roomCount.total) {
    for (const room of DEFAULT_ROOM_TYPES) {
      await run(
        "INSERT INTO room_types (name, total_units, available_units, price, active) VALUES (?, ?, ?, ?, ?)",
        [room.name, room.total_units, room.available_units, room.price, room.active]
      );
    }
  }

  const tourCount = await get("SELECT COUNT(*) AS total FROM tours");
  if (!tourCount.total) {
    for (const tour of DEFAULT_TOURS) {
      await run(
        "INSERT INTO tours (name, route_label, departure_time, return_time, available_slots, price, active) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [tour.name, tour.route_label, tour.departure_time, tour.return_time, tour.available_slots, tour.price, tour.active]
      );
    }
  }
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(ROOT_DIR));

app.get("/", (_request, response) => {
  response.redirect("http://localhost:5173");
});

app.get("/api/health", (_request, response) => {
  response.json({ ok: true, database: DB_PATH, message: "Backend nuevo del hotel activo." });
});

app.get("/api/catalog", async (_request, response) => {
  try {
    const [rooms, tours] = await Promise.all([
      all("SELECT id, name, total_units, available_units, price, active FROM room_types ORDER BY id ASC"),
      all("SELECT id, name, route_label, departure_time, return_time, available_slots, price, active FROM tours ORDER BY id ASC")
    ]);
    response.json({ rooms, tours });
  } catch {
    sendServerError(response, "No fue posible cargar el catalogo del hotel.");
  }
});

app.get("/api/account", async (request, response) => {
  const email = String(request.query.email || "").trim().toLowerCase();
  if (!email) {
    response.status(400).json({ message: "Debes indicar el correo del usuario." });
    return;
  }

  try {
    const user = await get(
      "SELECT full_name, email, phone, city, created_at FROM users WHERE email = ?",
      [email]
    );

    if (!user) {
      response.status(404).json({ message: "Usuario no encontrado." });
      return;
    }

    const [roomReservations, tourReservations] = await Promise.all([
      all(
        "SELECT id, room_type, check_in, check_out, guest_count, created_at, payment_option, payment_method, total_amount, amount_paid, payment_status FROM room_reservations WHERE email = ? ORDER BY created_at DESC",
        [email]
      ),
      all(
        "SELECT id, selected_tour, tour_date, people_count, created_at, payment_option, payment_method, total_amount, amount_paid, payment_status FROM tour_reservations WHERE email = ? ORDER BY created_at DESC",
        [email]
      )
    ]);

    response.json({
      user: {
        fullName: user.full_name,
        email: user.email,
        phone: user.phone,
        city: user.city,
        createdAt: user.created_at
      },
      roomReservations,
      tourReservations
    });
  } catch {
    sendServerError(response, "No fue posible cargar la cuenta del huesped.");
  }
});

app.post("/api/auth/register", async (request, response) => {
  const { name, document, email, phone, city, password } = request.body;

  if (!name || !document || !email || !phone || !city || !password) {
    response.status(400).json({ message: "Completa todos los campos del registro." });
    return;
  }
  if (!isValidEmail(email)) {
    response.status(400).json({ message: "Ingresa un correo valido." });
    return;
  }
  if (String(password).trim().length < 6) {
    response.status(400).json({ message: "La contrasena debe tener minimo 6 caracteres." });
    return;
  }

  try {
    const normalizedEmail = String(email).trim().toLowerCase();
    const existingUser = await get("SELECT id FROM users WHERE email = ?", [normalizedEmail]);
    if (existingUser) {
      response.status(409).json({ message: "Ese correo ya esta registrado." });
      return;
    }

    await run(
      "INSERT INTO users (full_name, document_number, email, phone, city, password_hash) VALUES (?, ?, ?, ?, ?, ?)",
      [String(name).trim(), String(document).trim(), normalizedEmail, String(phone).trim(), String(city).trim(), hashPassword(password)]
    );

    response.status(201).json({ message: "Registro completado. Ya puedes iniciar sesion." });
  } catch {
    sendServerError(response, "No fue posible completar el registro.");
  }
});

app.post("/api/auth/login", async (request, response) => {
  const { email, password } = request.body;

  if (!email || !password) {
    response.status(400).json({ message: "Debes ingresar correo y contrasena." });
    return;
  }
  if (!isValidEmail(email)) {
    response.status(400).json({ message: "Ingresa un correo valido." });
    return;
  }

  try {
    const normalizedEmail = String(email).trim().toLowerCase();
    const user = await get("SELECT full_name, email, password_hash FROM users WHERE email = ?", [normalizedEmail]);
    if (!user || !verifyPassword(password, user.password_hash)) {
      response.status(401).json({ message: "Correo o contrasena incorrectos." });
      return;
    }

    response.json({
      message: `Bienvenido, ${user.full_name}. Inicio de sesion correcto.`,
      user: { fullName: user.full_name, email: user.email }
    });
  } catch {
    sendServerError(response, "No fue posible iniciar sesion.");
  }
});

app.post("/api/admin/login", async (request, response) => {
  const { email, password } = request.body;

  if (!email || !password) {
    response.status(400).json({ message: "Debes ingresar correo y contrasena de administrador." });
    return;
  }

  try {
    const admin = await get("SELECT id, full_name, email, password_hash FROM admin_users WHERE email = ?", [String(email).trim().toLowerCase()]);
    if (!admin || !verifyPassword(password, admin.password_hash)) {
      response.status(401).json({ message: "Credenciales administrativas incorrectas." });
      return;
    }

    response.json({
      message: `Bienvenido, ${admin.full_name}.`,
      admin: { id: admin.id, fullName: admin.full_name, email: admin.email }
    });
  } catch {
    sendServerError(response, "No fue posible iniciar sesion administrativa.");
  }
});

app.post("/api/reservations/room", async (request, response) => {
  const { nombre, correo, entrada, salida, habitacion, huespedes, mensaje, payment_option, payment_method } = request.body;

  if (!nombre || !correo || !entrada || !salida || !habitacion || !huespedes) {
    response.status(400).json({ message: "Completa los datos obligatorios de la reserva de habitacion." });
    return;
  }
  if (!isValidEmail(correo)) {
    response.status(400).json({ message: "Ingresa un correo valido para la reserva de habitacion." });
    return;
  }
  if (!isValidDateRange(entrada, salida)) {
    response.status(400).json({ message: "La fecha de salida debe ser posterior a la fecha de entrada." });
    return;
  }

  try {
    const room = await get("SELECT id, name, available_units, price, active FROM room_types WHERE name = ?", [habitacion]);
    if (!room || !room.active) {
      response.status(400).json({ message: "La habitacion seleccionada no esta disponible." });
      return;
    }
    if (room.available_units <= 0) {
      response.status(400).json({ message: "No quedan habitaciones disponibles para esa opcion." });
      return;
    }

    const payment = buildPaymentSummary(room.price, payment_option);
    await run("UPDATE room_types SET available_units = available_units - 1 WHERE id = ?", [room.id]);
    await run(
      "INSERT INTO room_reservations (full_name, email, check_in, check_out, room_type, guest_count, notes, payment_option, payment_method, total_amount, amount_paid, payment_status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        String(nombre).trim(),
        String(correo).trim().toLowerCase(),
        entrada,
        salida,
        habitacion,
        huespedes,
        mensaje ? String(mensaje).trim() : "",
        String(payment.paymentOption),
        payment_method || "Tarjeta",
        payment.totalAmount,
        payment.amountPaid,
        payment.paymentStatus
      ]
    );

    response.status(201).json({ message: `Reserva de habitacion enviada. Pago registrado: $${payment.amountPaid.toLocaleString("es-CO")}.` });
  } catch {
    sendServerError(response, "No fue posible guardar la reserva de habitacion.");
  }
});

app.post("/api/reservations/tour", async (request, response) => {
  const selectedTour = request.body["tour-seleccionado"];
  const tourName = request.body["tour-nombre"];
  const tourEmail = request.body["tour-correo"];
  const tourDate = request.body["tour-fecha"];
  const peopleCount = request.body["tour-personas"];
  const tourNotes = request.body["tour-observaciones"];
  const paymentOption = request.body.payment_option;
  const paymentMethod = request.body.payment_method;

  if (!selectedTour || !tourName || !tourEmail || !tourDate || !peopleCount) {
    response.status(400).json({ message: "Completa los datos obligatorios de la reserva de tour." });
    return;
  }
  if (!isValidEmail(tourEmail)) {
    response.status(400).json({ message: "Ingresa un correo valido para la reserva del tour." });
    return;
  }

  try {
    const tour = await get("SELECT id, name, available_slots, price, active FROM tours WHERE name = ?", [selectedTour]);
    if (!tour || !tour.active) {
      response.status(400).json({ message: "Ese tour no esta disponible." });
      return;
    }

    const seatsRequested = parsePartySize(peopleCount);
    if (tour.available_slots < seatsRequested) {
      response.status(400).json({ message: "No hay cupos suficientes para ese tour." });
      return;
    }

    const payment = buildPaymentSummary(tour.price, paymentOption);
    await run("UPDATE tours SET available_slots = available_slots - ? WHERE id = ?", [seatsRequested, tour.id]);
    await run(
      "INSERT INTO tour_reservations (selected_tour, full_name, email, tour_date, people_count, notes, payment_option, payment_method, total_amount, amount_paid, payment_status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        selectedTour,
        String(tourName).trim(),
        String(tourEmail).trim().toLowerCase(),
        tourDate,
        peopleCount,
        tourNotes ? String(tourNotes).trim() : "",
        String(payment.paymentOption),
        paymentMethod || "Tarjeta",
        payment.totalAmount,
        payment.amountPaid,
        payment.paymentStatus
      ]
    );

    response.status(201).json({ message: `Reserva de ${selectedTour} enviada. Pago registrado: $${payment.amountPaid.toLocaleString("es-CO")}.` });
  } catch {
    sendServerError(response, "No fue posible guardar la reserva del tour.");
  }
});

app.get("/api/admin/dashboard", async (_request, response) => {
  try {
    const [users, rooms, tours, roomReservations, tourReservations] = await Promise.all([
      all("SELECT id, full_name, document_number, email, phone, city, created_at FROM users ORDER BY created_at DESC"),
      all("SELECT id, name, total_units, available_units, price, active FROM room_types ORDER BY id ASC"),
      all("SELECT id, name, route_label, departure_time, return_time, available_slots, price, active FROM tours ORDER BY id ASC"),
      all("SELECT id, full_name, email, room_type, check_in, check_out, guest_count, payment_status, amount_paid, total_amount, payment_method, created_at FROM room_reservations ORDER BY created_at DESC"),
      all("SELECT id, full_name, email, selected_tour, tour_date, people_count, payment_status, amount_paid, total_amount, payment_method, created_at FROM tour_reservations ORDER BY created_at DESC")
    ]);
    response.json({ users, rooms, tours, roomReservations, tourReservations });
  } catch {
    sendServerError(response, "No fue posible cargar el panel administrativo.");
  }
});

app.post("/api/admin/users", async (request, response) => {
  const { full_name, document_number, email, phone, city, password } = request.body;
  if (!full_name || !document_number || !email || !phone || !city || !password) {
    response.status(400).json({ message: "Completa todos los campos del nuevo usuario." });
    return;
  }
  if (!isValidEmail(email)) {
    response.status(400).json({ message: "Ingresa un correo valido." });
    return;
  }
  try {
    const normalizedEmail = String(email).trim().toLowerCase();
    const existingUser = await get("SELECT id FROM users WHERE email = ?", [normalizedEmail]);
    if (existingUser) {
      response.status(409).json({ message: "Ese correo ya esta registrado." });
      return;
    }
    await run(
      "INSERT INTO users (full_name, document_number, email, phone, city, password_hash) VALUES (?, ?, ?, ?, ?, ?)",
      [String(full_name).trim(), String(document_number).trim(), normalizedEmail, String(phone).trim(), String(city).trim(), hashPassword(password)]
    );
    response.status(201).json({ message: "Usuario creado correctamente desde el panel administrativo." });
  } catch {
    sendServerError(response, "No fue posible crear el usuario.");
  }
});

app.put("/api/admin/users/:id", async (request, response) => {
  const { full_name, document_number, email, phone, city } = request.body;
  if (!full_name || !document_number || !email || !phone || !city) {
    response.status(400).json({ message: "Completa todos los campos del usuario." });
    return;
  }
  if (!isValidEmail(email)) {
    response.status(400).json({ message: "Ingresa un correo valido." });
    return;
  }
  try {
    await run(
      "UPDATE users SET full_name = ?, document_number = ?, email = ?, phone = ?, city = ? WHERE id = ?",
      [String(full_name).trim(), String(document_number).trim(), String(email).trim().toLowerCase(), String(phone).trim(), String(city).trim(), request.params.id]
    );
    response.json({ message: "Usuario actualizado correctamente." });
  } catch {
    sendServerError(response, "No fue posible actualizar el usuario.");
  }
});

app.delete("/api/admin/users/:id", async (request, response) => {
  try {
    const user = await get("SELECT email FROM users WHERE id = ?", [request.params.id]);
    if (!user) {
      response.status(404).json({ message: "Usuario no encontrado." });
      return;
    }

    const [roomReservations, tourReservations] = await Promise.all([
      all("SELECT room_type FROM room_reservations WHERE email = ?", [user.email]),
      all("SELECT selected_tour, people_count FROM tour_reservations WHERE email = ?", [user.email])
    ]);

    for (const reservation of roomReservations) {
      await run("UPDATE room_types SET available_units = available_units + 1 WHERE name = ?", [reservation.room_type]);
    }
    for (const reservation of tourReservations) {
      await run("UPDATE tours SET available_slots = available_slots + ? WHERE name = ?", [parsePartySize(reservation.people_count), reservation.selected_tour]);
    }

    await run("DELETE FROM room_reservations WHERE email = ?", [user.email]);
    await run("DELETE FROM tour_reservations WHERE email = ?", [user.email]);
    await run("DELETE FROM users WHERE id = ?", [request.params.id]);

    response.json({ message: "Usuario y reservas asociadas eliminados." });
  } catch {
    sendServerError(response, "No fue posible eliminar el usuario.");
  }
});

app.put("/api/admin/rooms/:id", async (request, response) => {
  const { name, total_units, available_units, price, active } = request.body;
  const totalUnits = Number(total_units);
  const availableUnits = Number(available_units);
  const normalizedPrice = Number(price);

  if (!name || Number.isNaN(totalUnits) || Number.isNaN(availableUnits) || Number.isNaN(normalizedPrice)) {
    response.status(400).json({ message: "Completa correctamente los datos de la habitacion." });
    return;
  }
  if (totalUnits < 0 || availableUnits < 0 || normalizedPrice < 0) {
    response.status(400).json({ message: "Los valores de la habitacion no pueden ser negativos." });
    return;
  }
  if (availableUnits > totalUnits) {
    response.status(400).json({ message: "Las habitaciones disponibles no pueden superar el total." });
    return;
  }

  try {
    await run(
      "UPDATE room_types SET name = ?, total_units = ?, available_units = ?, price = ?, active = ? WHERE id = ?",
      [String(name).trim(), totalUnits, availableUnits, normalizedPrice, Number(active) ? 1 : 0, request.params.id]
    );
    response.json({ message: "Habitacion actualizada correctamente." });
  } catch {
    sendServerError(response, "No fue posible actualizar la habitacion.");
  }
});

app.delete("/api/admin/rooms/:id", async (request, response) => {
  try {
    await run("DELETE FROM room_types WHERE id = ?", [request.params.id]);
    response.json({ message: "Habitacion eliminada." });
  } catch {
    sendServerError(response, "No fue posible eliminar la habitacion.");
  }
});

app.put("/api/admin/tours/:id", async (request, response) => {
  const { name, route_label, departure_time, return_time, available_slots, price, active } = request.body;
  const availableSlots = Number(available_slots);
  const normalizedPrice = Number(price);

  if (!name || !route_label || !departure_time || !return_time) {
    response.status(400).json({ message: "Completa los datos del tour." });
    return;
  }
  if (Number.isNaN(availableSlots) || Number.isNaN(normalizedPrice)) {
    response.status(400).json({ message: "Ingresa valores numericos validos para el tour." });
    return;
  }
  if (availableSlots < 0 || normalizedPrice < 0) {
    response.status(400).json({ message: "Los cupos y el precio del tour no pueden ser negativos." });
    return;
  }

  try {
    await run(
      "UPDATE tours SET name = ?, route_label = ?, departure_time = ?, return_time = ?, available_slots = ?, price = ?, active = ? WHERE id = ?",
      [String(name).trim(), String(route_label).trim(), String(departure_time).trim(), String(return_time).trim(), availableSlots, normalizedPrice, Number(active) ? 1 : 0, request.params.id]
    );
    response.json({ message: "Tour actualizado correctamente." });
  } catch {
    sendServerError(response, "No fue posible actualizar el tour.");
  }
});

app.delete("/api/admin/tours/:id", async (request, response) => {
  try {
    await run("DELETE FROM tours WHERE id = ?", [request.params.id]);
    response.json({ message: "Tour eliminado." });
  } catch {
    sendServerError(response, "No fue posible eliminar el tour.");
  }
});

app.post("/api/admin/room-reservations", async (request, response) => {
  const { full_name, email, check_in, check_out, room_type, guest_count, payment_option, payment_method, notes } = request.body;
  if (!full_name || !email || !check_in || !check_out || !room_type || !guest_count) {
    response.status(400).json({ message: "Completa los datos de la nueva reserva de habitacion." });
    return;
  }
  if (!isValidEmail(email)) {
    response.status(400).json({ message: "Ingresa un correo valido para la reserva." });
    return;
  }
  if (!isValidDateRange(check_in, check_out)) {
    response.status(400).json({ message: "La fecha de salida debe ser posterior a la fecha de entrada." });
    return;
  }

  try {
    const room = await get("SELECT id, available_units, price, active FROM room_types WHERE name = ?", [room_type]);
    if (!room || !room.active || room.available_units <= 0) {
      response.status(400).json({ message: "No hay disponibilidad para esa habitacion." });
      return;
    }

    const payment = buildPaymentSummary(room.price, payment_option);
    await run("UPDATE room_types SET available_units = available_units - 1 WHERE id = ?", [room.id]);
    await run(
      "INSERT INTO room_reservations (full_name, email, check_in, check_out, room_type, guest_count, notes, payment_option, payment_method, total_amount, amount_paid, payment_status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        String(full_name).trim(),
        String(email).trim().toLowerCase(),
        check_in,
        check_out,
        room_type,
        guest_count,
        notes ? String(notes).trim() : "",
        String(payment.paymentOption),
        payment_method || "Tarjeta",
        payment.totalAmount,
        payment.amountPaid,
        payment.paymentStatus
      ]
    );
    response.status(201).json({ message: "Reserva de habitacion creada correctamente." });
  } catch {
    sendServerError(response, "No fue posible crear la reserva de habitacion.");
  }
});

app.put("/api/admin/room-reservations/:id", async (request, response) => {
  const { check_in, check_out, payment_status } = request.body;
  if (!check_in || !check_out || !payment_status) {
    response.status(400).json({ message: "Completa los datos de la reserva de habitacion." });
    return;
  }
  if (!isValidDateRange(check_in, check_out)) {
    response.status(400).json({ message: "La fecha de salida debe ser posterior a la fecha de entrada." });
    return;
  }
  try {
    await run("UPDATE room_reservations SET check_in = ?, check_out = ?, payment_status = ? WHERE id = ?", [check_in, check_out, payment_status, request.params.id]);
    response.json({ message: "Reserva de habitacion actualizada." });
  } catch {
    sendServerError(response, "No fue posible actualizar la reserva de habitacion.");
  }
});

app.delete("/api/admin/room-reservations/:id", async (request, response) => {
  try {
    const reservation = await get("SELECT room_type FROM room_reservations WHERE id = ?", [request.params.id]);
    if (!reservation) {
      response.status(404).json({ message: "Reserva de habitacion no encontrada." });
      return;
    }
    await run("UPDATE room_types SET available_units = available_units + 1 WHERE name = ?", [reservation.room_type]);
    await run("DELETE FROM room_reservations WHERE id = ?", [request.params.id]);
    response.json({ message: "Reserva de habitacion eliminada." });
  } catch {
    sendServerError(response, "No fue posible eliminar la reserva de habitacion.");
  }
});

app.post("/api/admin/tour-reservations", async (request, response) => {
  const { full_name, email, selected_tour, tour_date, people_count, payment_option, payment_method, notes } = request.body;
  if (!full_name || !email || !selected_tour || !tour_date || !people_count) {
    response.status(400).json({ message: "Completa los datos de la nueva reserva de tour." });
    return;
  }
  if (!isValidEmail(email)) {
    response.status(400).json({ message: "Ingresa un correo valido para la reserva del tour." });
    return;
  }

  try {
    const tour = await get("SELECT id, available_slots, price, active FROM tours WHERE name = ?", [selected_tour]);
    if (!tour || !tour.active) {
      response.status(400).json({ message: "Ese tour no esta disponible." });
      return;
    }
    const seatsRequested = parsePartySize(people_count);
    if (tour.available_slots < seatsRequested) {
      response.status(400).json({ message: "No hay cupos suficientes para ese tour." });
      return;
    }

    const payment = buildPaymentSummary(tour.price, payment_option);
    await run("UPDATE tours SET available_slots = available_slots - ? WHERE id = ?", [seatsRequested, tour.id]);
    await run(
      "INSERT INTO tour_reservations (selected_tour, full_name, email, tour_date, people_count, notes, payment_option, payment_method, total_amount, amount_paid, payment_status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        selected_tour,
        String(full_name).trim(),
        String(email).trim().toLowerCase(),
        tour_date,
        people_count,
        notes ? String(notes).trim() : "",
        String(payment.paymentOption),
        payment_method || "Tarjeta",
        payment.totalAmount,
        payment.amountPaid,
        payment.paymentStatus
      ]
    );
    response.status(201).json({ message: "Reserva de tour creada correctamente." });
  } catch {
    sendServerError(response, "No fue posible crear la reserva de tour.");
  }
});

app.put("/api/admin/tour-reservations/:id", async (request, response) => {
  const { tour_date, payment_status } = request.body;
  if (!tour_date || !payment_status) {
    response.status(400).json({ message: "Completa los datos de la reserva del tour." });
    return;
  }
  try {
    await run("UPDATE tour_reservations SET tour_date = ?, payment_status = ? WHERE id = ?", [tour_date, payment_status, request.params.id]);
    response.json({ message: "Reserva de tour actualizada." });
  } catch {
    sendServerError(response, "No fue posible actualizar la reserva del tour.");
  }
});

app.delete("/api/admin/tour-reservations/:id", async (request, response) => {
  try {
    const reservation = await get("SELECT selected_tour, people_count FROM tour_reservations WHERE id = ?", [request.params.id]);
    if (!reservation) {
      response.status(404).json({ message: "Reserva de tour no encontrada." });
      return;
    }
    await run("UPDATE tours SET available_slots = available_slots + ? WHERE name = ?", [parsePartySize(reservation.people_count), reservation.selected_tour]);
    await run("DELETE FROM tour_reservations WHERE id = ?", [request.params.id]);
    response.json({ message: "Reserva de tour eliminada." });
  } catch {
    sendServerError(response, "No fue posible eliminar la reserva de tour.");
  }
});

createSchema()
  .then(seedData)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Backend nuevo activo en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("No se pudo iniciar el backend nuevo.", error);
    process.exit(1);
  });
