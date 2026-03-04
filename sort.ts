type Stack = "STANDARD" | "SPECIAL" | "REJECTED";

const VOLUME_THRESHOLD = 1_000_000; // cm³
const DIMENSION_THRESHOLD = 150;    // cm
const MASS_THRESHOLD = 20;          // kg

const isBulky = (width: number, height: number, length: number): boolean =>
  width * height * length >= VOLUME_THRESHOLD ||
  Math.max(width, height, length) >= DIMENSION_THRESHOLD;

const isHeavy = (mass: number): boolean => mass >= MASS_THRESHOLD;

export function sort(width: number, height: number, length: number, mass: number): Stack {
  const bulky = isBulky(width, height, length);
  const heavy = isHeavy(mass);

  if (bulky && heavy) return "REJECTED";
  if (bulky || heavy) return "SPECIAL";
  return "STANDARD";
}
