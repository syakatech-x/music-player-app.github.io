const progress = document.getElementById("progress");
progress.value = 0;
const song = document.getElementById("song");
const ctrlIcon = document.getElementById("control-icon");
const currentTimeEl = document.querySelector(".music-player .current-time");
const backwardBtn = document.querySelector(".backward-btn");
const forwardBtn = document.querySelector(".forward-btn");
const songImage = document.querySelector(".song-image");

song.onloadedmetadata = () => {
    progress.max = song.duration;
    progress.value = song.currentTime;
};

function ctrlSong() {
    if (ctrlIcon.classList.contains("pause")) {
        ctrlIcon.classList.remove("pause");
        ctrlIcon.classList.add("play");
        ctrlIcon.src = "img/arrow-play.svg";
        songImage.style.animationPlayState = "paused";
        song.pause();
    } else {
        ctrlIcon.classList.remove("play");
        ctrlIcon.classList.add("pause");
        ctrlIcon.src = "img/pause.svg";
        songImage.style.animationPlayState = "running";
        song.play();
    }
}

if (song.play()) {
    setInterval(() => {
        progress.value = song.currentTime;
    }, 500);
}

forwardBtn.addEventListener("click", () => {
        song.currentTime += 5;
});

backwardBtn.addEventListener("click", () => {
    song.currentTime -= 5;
});

song.addEventListener("timeupdate", () => {
    progress.value = song.currentTime;

    const mins = Math.floor(song.currentTime / 60);
    const secs = Math.floor(song.currentTime % 60);
    const minsDurationSong = Math.floor(song.duration / 60);
    const secsDurationSong = Math.floor(song.duration % 60);

    const formatTime = `${String(mins).padStart(2, "0")}:${String(
        secs
    ).padStart(2, "0")} / ${String(minsDurationSong).padStart(
        2,
        "0"
    )}:${secsDurationSong}`;
    currentTimeEl.innerHTML = formatTime;
});

progress.onchange = () => {
    song.play();
    song.currentTime = progress.value;
};

console.log(window);
