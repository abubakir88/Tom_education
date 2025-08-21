// Dark mode
function toggleDarkMode() {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    document.body.classList.add("bg-gray-900", "text-white");
    document.body.classList.remove("bg-white", "text-gray-800");
  } else {
    document.body.classList.add("bg-white", "text-gray-800");
    document.body.classList.remove("bg-gray-900", "text-white");
  }
}

// Kurslarni yuklash
async function loadCourses() {
  let res = await fetch("courses.json");
  let courses = await res.json();

  let container = document.getElementById("courses");
  container.innerHTML = "";

  courses.forEach((course) => {
    let card = document.createElement("div");
    card.className = "p-4 border rounded-xl shadow hover:shadow-lg transition";
    card.innerHTML = `
      <h4 class="text-lg font-bold">${course.title}</h4>
      <p>Davomiyligi: ${course.duration}</p>
      <p>Narxi: ${course.price}</p>
    `;
    container.appendChild(card);
  });
}
loadCourses();

// Til almashtirish
async function changeLanguage(lang) {
  let res = await fetch(`lang-${lang}.json`);
  let texts = await res.json();

  document.getElementById("hero-title").innerText = texts.heroTitle;
  document.getElementById("hero-subtitle").innerText = texts.heroSubtitle;
  document.getElementById("courses-title").innerText = texts.coursesTitle;
  document.getElementById("footer-text").innerText = texts.footer;
}
