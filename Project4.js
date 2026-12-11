// Notes page only: search, filter and the note viewer.
// To add a note: add an object to NOTES. "sections" is optional; without it the card shows "Request this note".
const NOTES = [
  {
    t: "Network Security",
    cat: "BS CY",
    d: "Firewalls, encryption, VPNs and common cyber attacks explained simply.",
    tags: "cyber security cryptography firewall network"
  },
  {
    t: "Linked Lists",
    cat: "BS CS",
    d: "Singly, doubly and circular lists with diagrams and exam tips.",
    tags: "data structures nodes pointers"
  },
  {
    t: "Statistics Basics",
    cat: "BS DS",
    d: "Mean, median, mode, variance and standard deviation made simple.",
    tags: "probability data mean median"
  },
  {
    t: "Neural Networks",
    cat: "BS AI",
    d: "Neurons, layers, activation functions and training in plain English.",
    tags: "ai deep learning perceptron"
  },
  {
    t: "Software Testing",
    cat: "BS SE",
    d: "Unit, integration and system testing with a quick comparison table.",
    tags: "qa test cases requirements"
  }
];

const CATS = ["All", "BS CS", "BS DS", "BS AI", "BS SE", "BS CY"];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

$("cat").innerHTML = CATS.map(c => `<option>${c}</option>`).join("");

function render() {
  const q = $("q").value.trim().toLowerCase();
  const cat = $("cat").value;

  const list = NOTES.map((n, i) => ({ n, i })).filter(({ n }) =>
    (cat === "All" || n.cat === cat) &&
    (n.t + " " + n.d + " " + n.tags + " " + n.cat).toLowerCase().includes(q)
  );

  $("noteCards").innerHTML = list.map(({ n, i }) => `
    <article class="card">
      <span class="tag">${esc(n.cat)}</span>
      <h3>${esc(n.t)}</h3>
      <p class="full">${esc(n.d)}</p>
      ${n.sections
        ? `<button class="btn btn-main" data-open="${i}">Read note</button>`
        : `<a class="btn btn-dark" href="Project1d.html?topic=${encodeURIComponent(n.t)}">${n.cat === "BS CY" ? "Request Cyber Security notes" : "Request this note"}</a>`}
    </article>
  `).join("");

  $("count").textContent = list.length + (list.length === 1 ? " note" : " notes");
  $("empty").hidden = list.length > 0;
}

function section(s) {
  let h = `<h3>${esc(s.h)}</h3>`;

  if (s.flow) {
    h += `<div class="flowrow">${s.flow.map(x => `<span>${esc(x)}</span>`).join("")}</div>`;
  }

  if (s.text) {
    h += `<p>${esc(s.text)}</p>`;
  }

  if (s.rows) {
    h +=
      `<div class="tbl"><table><thead><tr>${s.head.map(x => `<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>` +
      s.rows.map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join("")}</tr>`).join("") +
      `</tbody></table></div>`;
  }

  return h;
}

$("noteCards").addEventListener("click", e => {
  const b = e.target.closest("[data-open]");
  if (!b) return;

  const n = NOTES[b.dataset.open];
  $("vTitle").textContent = n.t;
  $("vBody").innerHTML = n.sections.map(section).join("");
  $("viewer").showModal();
});

$("vClose").onclick = () => $("viewer").close();

$("viewer").addEventListener("click", e => {
  if (e.target === $("viewer")) $("viewer").close();
});

$("q").addEventListener("input", render);
$("cat").addEventListener("change", render);

render();