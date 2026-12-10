// 🌌 --- Animation du fond étoilé ---
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

const projectsData = {
"luxfera": {
  title: "Luxfera",
  role: "Focus: Gameplay Programming, Level Design",
  desc: "A 2D arcade shoot’em up prototype built in Unity where players survive waves of enemies across three linear levels with increasing difficulty. The gameplay combines projectile dodging, enemy wave management, and a unique close-range mechanic called the Filament Whip, allowing multi-target attacks, enemy executions, chain eliminations, and projectile parries. The prototype focuses on fast-paced combat, player responsiveness, and gameplay experimentation.",
  images: ["images/whip.png", "images/menu.png", "images/tuto.png", "images/levels.png"]
},

"sweet-reverie": {
  title: "Sweet Reverie",
 role: "Game Programming, Level Design, Environment Design",
  desc: "Sweet Reverie is a 3D isometric action roguelite developed with Unity 6 as our final project for the Video Game Creator program. The game follows a baker who has lost their sense of taste and must explore dangerous dungeons to collect ingredients and restore it.\n\nThe gameplay combines fast-paced combat, dungeon exploration, room-based progression, traps, and resource collection. Players return to a bakery hub between runs, where collected ingredients contribute to recipe creation and progression. The experience culminates in tasting challenges that test the recipes created by the player.\n\nMy contributions focused on gameplay programming, game mechanics, level and room design, environment setup, and implementing gameplay systems to create a cohesive player experience.",
  images: ["images/SW (1).png", "images/SW (2).png","images/SW (3).png","images/SW (4).png","images/SW (5).png","images/SW (6).png"]
},
"behind-wall": {
  title: "Behind the Wall",
  role: "Role: Gameplay Programming",
   desc: "Behind the Wall is a first-person adventure and escape game prototype developed with Unity. The project focuses on exploration, environmental puzzles, and interactive gameplay within a mysterious setting.\n\nPlayers explore different areas, search for clues, collect key objects, solve puzzles, and discover new paths while progressing through the environment.\n\nMy contributions included gameplay programming, puzzle design, interaction systems, and player progression.",
},

"dans-ombre": {
  title: "Dans l'Ombre",
  role: "Focus: Gameplay Programming",
  desc: "Dans l'Ombre is a first-person escape game prototype developed with Unity. Set in a mysterious house, the experience revolves around exploration, environmental interactions, and puzzle-solving.\n\nPlayers must investigate their surroundings, discover clues, unlock new areas, and find a way to escape before the guardian returns.\n\nMy contributions focused on gameplay mechanics, interaction systems, puzzle implementation, player progression, and integrating visual and audio elements to support the atmosphere.",
  images: [
    "images/DO.png",
    "images/DO2.png",
    "images/DO3.png",
    "images/DO4.png"
  ]
}



};

const modal = document.getElementById("project-modal");
const title = document.getElementById("modal-title");
const role = document.getElementById("modal-role");
const desc = document.getElementById("modal-desc");
const imagesContainer = document.getElementById("modal-images");

document.querySelectorAll(".episode-card").forEach(card => {
  card.addEventListener("click", (e) => {

    // éviter les conflits si on clique sur un lien (itch.io)
    if (e.target.tagName === "A") return;

    const btn = card.querySelector(".open-modal-btn");
    const projectId = btn.getAttribute("data-project");
    const project = projectsData[projectId];

    title.textContent = project.title;
    role.textContent = project.role;
    desc.textContent = project.desc;

    imagesContainer.innerHTML = "";

    project.images.forEach(img => {
      const image = document.createElement("img");
      image.src = img;
      imagesContainer.appendChild(image);
    });

    modal.style.display = "block";
  });
});

document.querySelector(".close-btn").onclick = () => {
  modal.style.display = "none";
};

window.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
};

let stars = [];
const STAR_COUNT = 200;

function initCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  stars = [];

  for (let i = 0; i < STAR_COUNT; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.5,
      speed: Math.random() * 0.5 + 0.1,
      opacity: Math.random() * 0.5 + 0.5,
    });
  }
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let star of stars) {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${star.opacity})`;
    ctx.fill();
  }
}

function animateStars() {
  drawStars();

  for (let star of stars) {
    star.y -= star.speed;
    if (star.y < 0) {
      star.y = canvas.height;
      star.x = Math.random() * canvas.width;
    }
  }

  requestAnimationFrame(animateStars);
}

initCanvas();
animateStars();
window.addEventListener("resize", initCanvas);

//  --- SLIDER PROJECTS INFINI ---
const sliders = document.querySelectorAll(".projects-slider");

sliders.forEach((slider) => {
  const track = slider.querySelector(".slider-track");
  const cards = Array.from(track.children);

  //  Cloner les cartes pour créer l'effet infini
  cards.forEach((card) => {
    const clone = card.cloneNode(true);
    track.appendChild(clone);
  });

  //  Boutons de navigation
  const prevBtn = slider.querySelector(".slider-btn.prev");
  const nextBtn = slider.querySelector(".slider-btn.next");

  let scrollSpeed = 0.8; // vitesse de défilement
  let autoScroll;

  //  Auto-scroll infini
  function startAutoScroll() {
    stopAutoScroll();
    autoScroll = setInterval(() => {
      track.scrollLeft += scrollSpeed;
      if (track.scrollLeft >= track.scrollWidth / 2) {
        track.scrollLeft = 0;
      }
    }, 15);
  }

  function stopAutoScroll() {
    clearInterval(autoScroll);
  }

  //  Lecture vidéo au survol
  track.querySelectorAll(".episode-card").forEach((card) => {
    const video = card.querySelector("video");
    if (video) {
      card.addEventListener("mouseenter", () => {
        stopAutoScroll();
        video.play();
      });
      card.addEventListener("mouseleave", () => {
        video.pause();
        video.currentTime = 0;
        startAutoScroll();
      });
    }
  });

  //  Contrôle manuel
  nextBtn.addEventListener("click", () => {
    track.scrollBy({ left: 400, behavior: "smooth" });
  });
  prevBtn.addEventListener("click", () => {
    track.scrollBy({ left: -400, behavior: "smooth" });
  });

  //  Stop auto-scroll quand on survole le slider
  slider.addEventListener("mouseenter", stopAutoScroll);
  slider.addEventListener("mouseleave", startAutoScroll);

  startAutoScroll();
});

//  --- GUIDE / MASCOTTE ---
const bubble = document.getElementById("guide-bubble");
const guide = document.getElementById("guide-character");

// Messages dynamiques selon le scroll
if (bubble) {
  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY;

    if (scrollPos < 600)
      bubble.textContent = "Hello! Welcome to my portfolio!";
    else if (scrollPos < 1200)
      bubble.textContent = "✨Here's a preview of my journey!";
    else if (scrollPos < 1800)
      bubble.textContent = "My preferred skills are here ✨";
    else if (scrollPos < 2600)
      bubble.textContent = "Discover my recent projects!";
    else
      bubble.textContent = "📩 Contact me if you want to collaborate 💌";
  });
}

// Animation de la mascotte (float léger)
if (guide && typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);

  gsap.to(guide, {
    y: -10,
    ease: "power1.inOut",
    scrollTrigger: {
      scrub: true,
      start: "top top",
      end: "bottom bottom",
    },
  });
}
