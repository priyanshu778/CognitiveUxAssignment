

// TASK 2 DATA


const videos = [
  "RJTCAL1DRro",
  "xmmxkmVSiq0",
  "jj_aUFX8SV8"
];

let currentVideo = 0;
let player;
let leadPlayer;

let formShown = false;
let formTimer = null;

const chapters = {
  RJTCAL1DRro: [
    { time: 0, title: "Introduction" },
    { time: 60, title: "Overview" },
    { time: 120, title: "Features" },
    { time: 240, title: "Conclusion" }
  ],

  xmmxkmVSiq0: [
    { time: 0, title: "Introduction" },
    { time: 90, title: "Tutorial" },
    { time: 240, title: "Advanced Tips" },
    { time: 360, title: "Ending" }
  ],

  jj_aUFX8SV8: [
    { time: 0, title: "Opening" },
    { time: 45, title: "Main Topic" },
    { time: 180, title: "Examples" },
    { time: 300, title: "Summary" }
  ]
};


// YOUTUBE API CALLBACK

function onYouTubeIframeAPIReady() {

  // TASK 2 PLAYER

  player = new YT.Player("player", {
    height: "450",
    width: "800",

    videoId: videos[currentVideo],

    playerVars: {
      origin: window.location.origin
    },

    events: {
      onReady: () => {
        renderChapters(videos[currentVideo]);
      }
    }
  });

  // TASK 3 PLAYER

  leadPlayer = new YT.Player("leadPlayer", {
    height: "500",
    width: "900",

    videoId: "RJTCAL1DRro",

    playerVars: {
      origin: window.location.origin
    },

    events: {
      onStateChange: onLeadPlayerStateChange
    }
  });
}

window.onYouTubeIframeAPIReady =
  onYouTubeIframeAPIReady;


// TASK 2 FUNCTIONS

function renderChapters(videoId) {

  const list =
    document.getElementById("chapterList");

  if (!list) return;

  list.innerHTML = "";

  chapters[videoId].forEach(chapter => {

    const li =
      document.createElement("li");

    li.textContent =
      `${formatTime(chapter.time)} - ${chapter.title}`;

    li.addEventListener("click", () => {

      if (player) {
        player.seekTo(chapter.time, true);
      }

    });

    list.appendChild(li);

  });

}

function formatTime(seconds) {

  const mins =
    Math.floor(seconds / 60);

  const secs =
    seconds % 60;

  return `${mins}:${secs
    .toString()
    .padStart(2, "0")}`;

}


// TASK 2 NEXT / PREV


document
.getElementById("videoNext")
?.addEventListener("click", () => {

  if (!player) return;

  currentVideo =
    (currentVideo + 1) % videos.length;

  player.loadVideoById(
    videos[currentVideo]
  );

  renderChapters(
    videos[currentVideo]
  );

});

document
.getElementById("videoPrev")
?.addEventListener("click", () => {

  if (!player) return;

  currentVideo =
    (currentVideo - 1 + videos.length)
    % videos.length;

  player.loadVideoById(
    videos[currentVideo]
  );

  renderChapters(
    videos[currentVideo]
  );

});


// CHAPTER GENERATOR


document
.getElementById("generateBtn")
?.addEventListener("click", () => {

  const url =
    document
      .getElementById("youtubeUrl")
      .value
      .trim();

  if (!url) {

    alert("Please enter YouTube URL");
    return;

  }

  const output =
    document.getElementById(
      "generatedChapters"
    );

  output.innerHTML = "";

  const duration =
    player?.getDuration() || 600;

  const count = 5;

  const gap =
    Math.floor(duration / count);

  const titles = [
    "Introduction",
    "Overview",
    "Main Discussion",
    "Key Takeaways",
    "Conclusion"
  ];

  for (let i = 0; i < count; i++) {

    const li =
      document.createElement("li");

    li.textContent =
      `${formatTime(i * gap)} - ${titles[i]}`;

    output.appendChild(li);

  }

});


// TASK 3


function onLeadPlayerStateChange(event) {

  if (
    event.data === YT.PlayerState.PLAYING &&
    !formShown &&
    !formTimer
  ) {

    formTimer = setTimeout(() => {

      if (!leadPlayer) return;

      leadPlayer.pauseVideo();

      document
        .getElementById(
          "leadFormOverlay"
        )
        ?.classList.add("show");

      formShown = true;

    }, 6000);

  }

}


// CLOSE FORM


document
.getElementById("closeForm")
?.addEventListener("click", () => {

  document
    .getElementById(
      "leadFormOverlay"
    )
    ?.classList.remove("show");

  if (leadPlayer) {
    leadPlayer.playVideo();
  }

});


// SUBMIT FORM


document
.getElementById("leadForm")
?.addEventListener("submit", (e) => {

  e.preventDefault();

  alert(
    "Lead submitted successfully!"
  );

  document
    .getElementById(
      "leadFormOverlay"
    )
    ?.classList.remove("show");

  if (leadPlayer) {
    leadPlayer.playVideo();
  }

});