import employees from "./data.js";                       // default import
import {                                                  // named imports
  searchEmployees, sortBy, departments, groupByDept,
  averageSalary, formatMoney, getCity, getManager,
  anyInactive, allPaid, findById,
} from "./utils.js";
import { runConceptDemos } from "./concepts.js";

const $ = (id) => document.getElementById(id);

// Central state; updated immutably with spread + computed keys
let state = { query: "", dept: "All", sortKey: "name", dir: "asc" };

function render() {
  const { query, dept, sortKey, dir } = state;               // destructuring
  const result = sortBy(searchEmployees(employees, query, { dept }), sortKey, dir);

  $("rows").innerHTML = result
    .map(
      (e) => `<tr>
        <td>${e.name}</td><td>${e.dept}</td><td>${e.role}</td>
        <td>${getCity(e)}</td><td>${formatMoney(e.salary)}</td><td>${getManager(e)}</td>
      </tr>`
    )
    .join("") || `<tr><td colspan="6">No employees found.</td></tr>`;

  const groups = groupByDept(result);
  const counts = Object.entries(groups)
    .map(([d, list]) => `${d}: ${list.length}`)
    .join(" | ");

  const statsItems = [
  `Showing ${result.length}/${employees.length}`,
  `Avg salary: ${formatMoney(averageSalary(result))}`,
  ...Object.entries(groups).map(([d, list]) => `${d}: ${list.length}`),
  `Anyone inactive? ${anyInactive(result) ? "Yes" : "No"}`,
  `All paid? ${allPaid(result)}`,
];

$("stats").innerHTML =
  "<ul>" + statsItems.map((item) => `<li>${item}</li>`).join("") + "</ul>";
}

// One handler for every control: the element's `name` becomes the state key
function handleChange({ target: { name, value } }) {
  state = { ...state, [name]: value };                       // computed key + spread
  render();
}

// Setup
$("dept").innerHTML = departments(employees)
  .map((d) => `<option value="${d}">${d === "All" ? "All Departments" : d}</option>`)
  .join("");

["query", "dept", "sortKey", "dir"].forEach((id) =>
  $(id).addEventListener(id === "query" ? "input" : "change", handleChange)
);

render();
$("concepts").textContent = runConceptDemos();

console.log("Find by id 3:", findById(employees, 3)?.name ?? "not found");
