import { DatabaseSync } from "node:sqlite";
import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { rooms } from "../../../src/data/content.ts";
import { validatePlan, countNights } from "../../../src/lib/booking.ts";

function fail(error: string, status = 400) {
  return Response.json({ error }, { status });
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return fail("Dữ liệu không hợp lệ.", 415);
  const data = await request.json().catch(() => null);
  const room = rooms.find((r) => r.slug === data?.slug);
  if (!room) return fail("Không tìm thấy phòng.", 404);
  const { arrival, departure, guests, name, phone, notes = "" } = data;
  if (
    ![arrival, departure, name, phone, notes].every(
      (v) => typeof v === "string",
    ) ||
    !Number.isInteger(guests) ||
    !name.trim() ||
    name.length > 80 ||
    notes.length > 1000 ||
    phone.length > 24 ||
    !/^\+?[0-9]{9,15}$/.test(phone.replace(/[ .-]/g, ""))
  )
    return fail("Kiểm tra họ tên và số điện thoại.");
  const today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(new Date());
  const error = validatePlan(data, room.guests, today);
  if (error) return fail(error);
  const id = randomUUID();
  const total = room.price * countNights(arrival, departure);
  let db;
  try {
    const dir = process.env.BOOKING_DATA_DIR || join(process.cwd(), ".data");
    mkdirSync(dir, { recursive: true, mode: 0o700 });
    db = new DatabaseSync(join(dir, "bookings.sqlite"));
    db.exec(`PRAGMA busy_timeout=3000;
 CREATE TABLE IF NOT EXISTS bookings (
 id TEXT PRIMARY KEY,room INTEGER NOT NULL,arrival TEXT NOT NULL,departure TEXT NOT NULL,
 guests INTEGER NOT NULL,name TEXT NOT NULL,phone TEXT NOT NULL,notes TEXT,total INTEGER NOT NULL,
 status TEXT DEFAULT 'pending',created_at TEXT DEFAULT CURRENT_TIMESTAMP
 );
 CREATE INDEX IF NOT EXISTS stays ON bookings(room, arrival, departure);`);
    // A single write statement checks availability and reserves the nights atomically.
    const result = db
      .prepare(
        `INSERT INTO bookings(id,room,arrival,departure,guests,name,phone,notes,total)
 SELECT ?,?,?,?,?,?,?,?,? WHERE NOT EXISTS (
 SELECT 1 FROM bookings WHERE room=? AND status!='cancelled' AND arrival < ? AND departure > ?
 )`,
      )
      .run(
        id,
        room.id,
        arrival,
        departure,
        guests,
        name.trim(),
        phone.trim(),
        notes.trim(),
        total,
        room.id,
        departure,
        arrival,
      );
    if (!result.changes)
      return fail(
        "Phòng đã có đơn trong thời gian này. Vui lòng chọn ngày khác.",
        409,
      );
    return Response.json({ id, total, status: "pending" }, { status: 201 });
  } catch {
    return fail("Chưa thể ghi nhận đặt phòng. Vui lòng thử lại sau.", 503);
  } finally {
    db?.close();
  }
}
