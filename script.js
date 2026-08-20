// ========================================
// CodeAlpha Music Player
// ========================================

// HTML Elements
const audio = document.getElementById("audio");
const cover = document.getElementById("cover");
const songTitle = document.getElementById("song-title");
const artist = document.getElementById("artist");

const playButton = document.getElementById("play");
const previousButton = document.getElementById("previous");
const nextButton = document.getElementById("next");

const progress = document.getElementById("progress");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

const volume = document.getElementById("volume");

const playlistItems = document.querySelectorAll(".playlist-item");


// ========================================
// Songs
// ========================================

const songs = [
    {
        title: "Midnight Piano",
        artist: "Instrumental",
        audio: "assets/music/song1.mp3.mp3",
        cover: "assets/images/cover1.jpg"
    },

    {
        title: "Acoustic Dreams",
        artist: "Instrumental",
        audio: "assets/music/song2.mp3.mp3",
        cover: "assets/images/cover2.jpg"
    },

    {
        title: "Chill Waves",
        artist: "Instrumental",
        audio: "assets/music/song3.mp3.mp3",
        cover: "assets/images/cover3.jpg"
    },

    {
        title: "Night Atmosphere",
        artist: "Instrumental",
        audio: "assets/music/song4.mp3.mp3",
        cover: "assets/images/cover4.jpg"
    },

    {
        title: "Retro Groove",
        artist: "Instrumental",
        audio: "assets/music/song5.mp3.mp3",
        cover: "assets/images/cover5.jpg"
    }
];


// ========================================
// Current Song
// ========================================

let currentSongIndex = 0;


// ========================================
// Load Song
// ========================================

function loadSong(index) {

    const song = songs[index];

    songTitle.textContent = song.title;
    artist.textContent = song.artist;

    cover.src = song.cover;
    cover.alt = `${song.title} album cover`;

    audio.src = song.audio;

    progress.value = 0;

    currentTime.textContent = "0:00";
    duration.textContent = "0:00";

    updatePlaylist();
}


// ========================================
// Play Song
// ========================================

function playSong() {

    audio.play();

    playButton.textContent = "⏸";

}


// ========================================
// Pause Song
// ========================================

function pauseSong() {

    audio.pause();

    playButton.textContent = "▶";

}


// ========================================
// Play / Pause
// ========================================

playButton.addEventListener("click", () => {

    if (audio.paused) {

        playSong();

    } else {

        pauseSong();

    }

});


// ========================================
// Next Song
// ========================================

function nextSong() {

    currentSongIndex++;

    if (currentSongIndex >= songs.length) {

        currentSongIndex = 0;

    }

    loadSong(currentSongIndex);

    playSong();

}


// ========================================
// Previous Song
// ========================================

function previousSong() {

    currentSongIndex--;

    if (currentSongIndex < 0) {

        currentSongIndex = songs.length - 1;

    }

    loadSong(currentSongIndex);

    playSong();

}


// ========================================
// Next / Previous Buttons
// ========================================

nextButton.addEventListener("click", nextSong);

previousButton.addEventListener("click", previousSong);


// ========================================
// Update Progress
// ========================================

audio.addEventListener("timeupdate", () => {

    if (!audio.duration) {
        return;
    }

    const percentage =
        (audio.currentTime / audio.duration) * 100;

    progress.value = percentage;

    currentTime.textContent =
        formatTime(audio.currentTime);

});


// ========================================
// Load Duration
// ========================================

audio.addEventListener("loadedmetadata", () => {

    duration.textContent =
        formatTime(audio.duration);

});


// ========================================
// Progress Bar
// ========================================

progress.addEventListener("input", () => {

    if (!audio.duration) {
        return;
    }

    audio.currentTime =
        (progress.value / 100) * audio.duration;

});


// ========================================
// Volume
// ========================================

volume.addEventListener("input", () => {

    audio.volume = volume.value;

});

audio.volume = volume.value;


// ========================================
// Automatic Next Song
// ========================================

audio.addEventListener("ended", () => {

    nextSong();

});


// ========================================
// Playlist
// ========================================

playlistItems.forEach((item) => {

    item.addEventListener("click", () => {

        const index = Number(item.dataset.index);

        if (index >= songs.length) {
            return;
        }

        currentSongIndex = index;

        loadSong(currentSongIndex);

        playSong();

    });

});


// ========================================
// Active Playlist Item
// ========================================

function updatePlaylist() {

    playlistItems.forEach((item, index) => {

        item.classList.remove("active");

        if (index === currentSongIndex) {

            item.classList.add("active");

        }

    });

}


// ========================================
// Format Time
// ========================================

function formatTime(time) {

    if (isNaN(time)) {
        return "0:00";
    }

    const minutes = Math.floor(time / 60);

    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds
        .toString()
        .padStart(2, "0")}`;

}


// ========================================
// Load First Song
// ========================================

loadSong(currentSongIndex);