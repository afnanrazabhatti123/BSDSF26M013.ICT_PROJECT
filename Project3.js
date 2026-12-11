// Shared script: runs on every page. Every block checks the element exists first.
const WA_NUMBER = "923708459161"; // 03708459161 in international format
const $ = id => document.getElementById(id);

// Programs (edit the subjects freely)
const PROGRAMS = [
  {
    k: "BS CS",
    full: "Computer Science",
    c: "#2f5bff",
    subs: ["ICT", "Programming", "Data Structures", "OOP", "Algorithms", "Operating Systems"]
  },
  {
    k: "BS DS",
    full: "Data Science",
    c: "#0fa968",
    subs: ["Statistics", "Python", "Databases", "Data Mining", "Visualization", "Machine Learning"]
  },
  {
    k: "BS AI",
    full: "Artificial Intelligence",
    c: "#8a4dff",
    subs: ["AI Basics", "Linear Algebra", "Neural Networks", "NLP", "Computer Vision", "Robotics"]
  },
  {
    k: "BS SE",
    full: "Software Engineering",
    c: "#f0562b",
    subs: ["Requirements", "Software Design", "Testing", "Web Development", "Project Management", "Databases"]
  },
  {
    k: "BS CY",
    full: "Cyber Security",
    c: "#00a8b5",
    subs: ["Network Security", "Cryptography", "Ethical Hacking", "Digital Forensics", "Information Security", "Linux"]
  }
];

// Mobile menu: Menu button dabane par links khulte hain
const menuBtn = $("menuBtn");
if (menuBtn) {
  menuBtn.onclick = () => {
    const open = $("mainNav").classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.textContent = open ? "Close" : "Menu";
  };
}

// Programs page: cards link to the form with the program preselected
const cards = $("cards");
if (cards && cards.classList.contains("cards") && !cards.children.length) {
  cards.innerHTML = PROGRAMS.map(p => `
    <a class="card" style="border-top-color:${p.c}" href="Project1d.html?prog=${encodeURIComponent(p.k)}" aria-label="Request ${p.k} notes">
      <h3>${p.k}</h3>
      <p class="full">${p.full}</p>
      <ul>
        ${p.subs.map(s => `<li>${s}</li>`).join("")}
      </ul>
      <span class="go">Request ${p.k} notes</span>
    </a>
  `).join("");
}

// Form page
if ($("fSem")) {
  $("fSem").innerHTML = Array.from({ length: 8 }, (_, i) => `<option>Semester ${i + 1}</option>`).join("");

  const params = new URLSearchParams(location.search);
  if (params.get("prog")) $("fProg").value = params.get("prog");
  if (params.get("topic")) $("fTopic").value = params.get("topic");

  $("fSend").onclick = () => {
    const name = $("fName").value.trim();
    const phone = $("fPhone").value.trim();
    const topic = $("fTopic").value.trim();
    const err = $("fErr");

    if (!topic) {
      err.textContent = "Tell us which subject and topics you need.";
      $("fTopic").focus();
      return;
    }

    if (phone && !/^[0-9+\s-]{10,16}$/.test(phone)) {
      err.textContent = "Enter a valid phone number, for example 0300 1234567.";
      $("fPhone").focus();
      return;
    }

    err.textContent = "";

    const msg =
      `Hello Fast Firm, I need notes.\n\n` +
      (name ? `Name: ${name}\n` : "") +
      (phone ? `My number: ${phone}\n` : "") +
      `Program: ${$("fProg").value}\n` +
      `Semester: ${$("fSem").value}\n` +
      `Subject and topics: ${topic}`;

    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  };
}

// Contact page
if ($("waDirect")) {
  $("waDirect").href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hello Fast Firm, I would like to get notes.")}`;
}

if ($("yr")) {
  $("yr").textContent = new Date().getFullYear();
}