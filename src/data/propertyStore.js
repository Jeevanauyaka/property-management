import seed from "./Properties";

const KEY = "properties";

export function getProperties() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(saved)) return saved;
  } catch {
    /* fall back to seed data */
  }
  return seed;
}

export function saveProperties(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function deleteProperty(id) {
  saveProperties(getProperties().filter((p) => String(p.id) !== String(id)));
}

export const CATEGORIES = ["Apartment", "Villa", "Plot", "Commercial", "PG"];

// Budget bands differ for sale and rent listings
export const BUDGETS = {
  Sale: [
    { value: "s1", label: "Under ₹50 Lakh", test: (p) => p < 5000000 },
    { value: "s2", label: "₹50 Lakh – ₹1 Cr", test: (p) => p >= 5000000 && p <= 10000000 },
    { value: "s3", label: "₹1 Cr – ₹3 Cr", test: (p) => p > 10000000 && p <= 30000000 },
    { value: "s4", label: "Above ₹3 Cr", test: (p) => p > 30000000 },
  ],
  Rent: [
    { value: "r1", label: "Under ₹15,000 / month", test: (p) => p < 15000 },
    { value: "r2", label: "₹15,000 – ₹30,000", test: (p) => p >= 15000 && p <= 30000 },
    { value: "r3", label: "₹30,000 – ₹60,000", test: (p) => p > 30000 && p <= 60000 },
    { value: "r4", label: "Above ₹60,000", test: (p) => p > 60000 },
  ],
};
