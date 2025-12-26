const grid = document.getElementById("grid");

let videos = [];
let currentIndex = 0;

// 🔥 FETCH VIDEOS FROM BACKEND (videos.json)
fetch("http://10.38.222.228:5000/api/videos")
  .then(res => res.json())
  .then(data => {
    videos = data;

    if (videos.length === 0) {
      grid.innerHTML = "<h2>No videos uploaded</h2>";
      return;
    }

    renderCards();
  })
  .catch(err => {
    console.error("Failed to load videos", err);
    grid.innerHTML = "<h2>Error loading videos</h2>";
  });

// 🎴 Render video cards
function renderCards() {
  grid.innerHTML = "";

  videos.forEach((video, index) => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerText = video.title;

    if (index === 0) div.classList.add("focus");

    grid.appendChild(div);
  });
}

// 🎮 Remote navigation
document.addEventListener("keydown", (e) => {
  if (!videos.length) return;

  switch (e.key) {
    case "ArrowRight":
      move(1);
      break;

    case "ArrowLeft":
      move(-1);
      break;

    case "ArrowDown":
      move(3);
      break;

    case "ArrowUp":
      move(-3);
      break;

    case "Enter":
      playVideo();
      break;
  }
});

function move(step) {
  const cards = document.querySelectorAll(".card");
  if (!cards.length) return;

  cards[currentIndex].classList.remove("focus");
  currentIndex += step;

  if (currentIndex < 0) currentIndex = 0;
  if (currentIndex >= cards.length) currentIndex = cards.length - 1;

  cards[currentIndex].classList.add("focus");
}

// ▶ PLAY VIDEO
function playVideo() {
  const video = videos[currentIndex];

  document.body.innerHTML = `
    <video 
      src="${video.videoUrl}" 
      controls 
      autoplay 
      style="width:100%; height:100vh; background:black">
    </video>
  `;
}
