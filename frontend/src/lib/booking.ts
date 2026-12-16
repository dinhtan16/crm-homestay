export function localDay(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
export function nextDay(value: string) {
  const date = new Date(`${value}T12:00:00`);
  date.setDate(date.getDate() + 1);
  return localDay(date);
}
export function isDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) return false;
  const date = new Date(`${value}T12:00:00`);
  return Number.isFinite(date.getTime()) && localDay(date) === value;
}
export function countNights(arrival: string, departure: string) {
  if (!isDate(arrival) || !isDate(departure)) return 0;
  return Math.round(
    (Date.parse(`${departure}T00:00:00Z`) -
      Date.parse(`${arrival}T00:00:00Z`)) /
      86400000,
  );
}
export function validatePlan(
  {
    arrival,
    departure,
    guests,
  }: { arrival: string; departure: string; guests: string | number },
  capacity: number,
  today = localDay(),
) {
  if (!isDate(arrival) || !isDate(departure))
    return "Chọn đủ ngày nhận và trả phòng.";
  if (arrival < today) return "Ngày nhận phòng không được ở quá khứ.";
  const nights = countNights(arrival, departure);
  if (nights < 1) return "Ngày trả phòng cần sau ngày nhận phòng.";
  if (nights > 30) return "Bản tính giá hỗ trợ tối đa 30 đêm mỗi kỳ nghỉ.";
  if (
    !Number.isInteger(Number(guests)) ||
    Number(guests) < 1 ||
    Number(guests) > capacity
  )
    return `Căn này phù hợp từ 1 đến ${capacity} khách.`;
  return "";
}
export function normalize(value: string) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}
