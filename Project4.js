// Notes page only: search, filter and the note viewer.
// To add a note: add an object to NOTES. "sections" is optional; without it the card shows "Request this note".
const NOTES = [
  {
    t: "Interstellar (2014)",
    cat: "Movie Notes",
    d: "Characters, every scene, the ending and the science concepts.",
    tags: "movie nolan scenes characters black hole time dilation wormhole",
    sections: [
      {
        h: "Story in one flow",
        flow: [
          "Dying Earth",
          "Ghost message",
          "NASA Plan A and B",
          "Wormhole",
          "Miller and Mann planets",
          "Black hole",
          "Tesseract",
          "Murph solves gravity"
        ]
      },
      {
        h: "Main characters",
        head: ["Character", "Actor", "Role"],
        rows: [
          ["Joseph Cooper", "Matthew McConaughey", "Ex-NASA pilot turned farmer, father of Murph and Tom"],
          ["Murph Cooper", "Mackenzie Foy / Jessica Chastain", "Cooper's daughter; solves the gravity equation"],
          ["Tom Cooper", "Timothee Chalamet / Casey Affleck", "Cooper's son; stays on the farm"],
          ["Professor Brand", "Michael Caine", "NASA leader, Amelia's father"],
          ["Amelia Brand", "Anne Hathaway", "Biologist and astronaut on the Endurance"],
          ["Dr. Mann", "Matt Damon", "Scout astronaut on the ice planet"],
          ["TARS and CASE", "Robots", "Ex-military robots with adjustable honesty and humor"]
        ]
      },
      {
        h: "Scene by scene",
        head: ["Scene", "What happens"],
        rows: [
          ["1. Earth is dying", "Blight kills crops and dust storms are constant. Cooper farms because the world needs farmers."],
          ["2. The ghost", "Dust forms binary code that gives geographic coordinates."],
          ["3. Finding NASA", "The coordinates lead to a hidden NASA base."],
          ["4. The plan", "Plan A: solve gravity and launch stations. Plan B: carry 5,000 frozen embryos to a new planet."],
          ["5. The goodbye", "Cooper accepts the mission. Murph refuses to say goodbye. He gives her his watch."],
          ["6. The journey", "The crew travels two years to Saturn and enters the wormhole."],
          ["7. Miller's planet", "1 hour there is 7 years on Earth. A giant wave kills Doyle."],
          ["8. Messages", "Decades of messages: Tom has a family and Murph is an adult scientist."],
          ["9. The decision", "Cooper chooses Mann's planet because his data looked stronger."],
          ["10. Mann's planet", "Mann faked his data. He attacks Cooper. Brand saves him."],
          ["11. Mann's betrayal", "Mann dies after a failed docking. Cooper manually docks the damaged ship."],
          ["12. Sacrifice", "Cooper and TARS detach and fall into Gargantua so Amelia can reach Edmunds."],
          ["13. On Earth", "Professor Brand confesses that Plan A was never possible."],
          ["14. The tesseract", "Cooper sees Murph's room across time and sends data using gravity and Morse code."],
          ["15. Murph solves it", "Murph reads the watch and solves the gravity equation."],
          ["16. The ending", "Cooper is rescued, meets old Murph and flies to Amelia on Edmunds' planet."]
        ]
      },
      {
        h: "Key concepts",
        head: ["Concept", "In the film"],
        rows: [
          ["Time dilation", "Gravity slows time. Near Gargantua, 1 hour is 7 Earth years."],
          ["Wormhole", "A shortcut through spacetime, shown as a sphere."],
          ["Black hole", "Gargantua was shown accurately with physicist Kip Thorne."],
          ["Tesseract", "A space where time becomes a physical dimension."],
          ["Gravity across dimensions", "The only force that can cross dimensions, so Cooper uses it to send messages."],
          ["Predestination paradox", "Cooper sends the data that creates the beings who sent him there."],
          ["Slingshot maneuver", "Using a massive object's gravity to gain speed."]
        ]
      },
      {
        h: "Themes",
        text: "Humanity must leave Earth but should not abandon those left behind. Love and time connect people. Fear makes people lie; truth and sacrifice save people. The future saves the past."
      }
    ]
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

const CATS = ["All", "Movie Notes", "BS CS", "BS DS", "BS AI", "BS SE"];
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
        : `<a class="btn btn-dark" href="Project1d.html?topic=${encodeURIComponent(n.t)}">Request this note</a>`}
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