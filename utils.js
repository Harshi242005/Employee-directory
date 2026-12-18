// ---------- find / some / every ----------
export const findById = (list, id) => list.find((e) => e.id === id);
export const anyInactive = (list) => list.some(({ active }) => !active);
export const allPaid = (list) => list.every(({ salary }) => salary > 0);

// ---------- optional chaining + nullish coalescing ----------
export const getCity = (e) => e?.address?.city ?? "Remote";
export const getManager = (e) => e?.manager ?? "—";

// ---------- filter + destructuring + default params ----------
export const searchEmployees = (list, query = "", { dept = "All" } = {}) => {
  const q = query.trim().toLowerCase();

  return list.filter(({ name, role, dept: d, skills = [] }) => {
    const matchesDept = dept === "All" || d === dept;
    const matchesText =
      !q ||
      [name, role, ...skills].some((text) => text.toLowerCase().includes(q));
    return matchesDept && matchesText;
  });
};

// ---------- sort (copy first with spread, never mutate the original) ----------
export const sortBy = (list, key, dir = "asc") => {
  const factor = dir === "asc" ? 1 : -1;
  return [...list].sort((a, b) => {
    const [x, y] = [a[key], b[key]];
    const result = typeof x === "number" ? x - y : String(x).localeCompare(String(y));
    return result * factor;
  });
};

// ---------- map ----------
export const departments = (list) => ["All", ...new Set(list.map((e) => e.dept))];

// ---------- reduce ----------
// computed keys: [dept] becomes the property name
export const groupByDept = (list) =>
  list.reduce((acc, e) => ({ ...acc, [e.dept]: [...(acc[e.dept] ?? []), e] }), {});

// rest parameters
export const sum = (...nums) => nums.reduce((a, b) => a + b, 0);

export const averageSalary = (list) =>
  list.length ? sum(...list.map((e) => e.salary)) / list.length : 0;

export const formatMoney = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
