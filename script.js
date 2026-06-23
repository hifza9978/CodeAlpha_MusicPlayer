const audio = document.getElementById('audio');
const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const title = document.getElementById('song-title');
const artist = document.getElementById('artist-name');
const progressBar = document.getElementById('progress-bar');
const progressArea = document.getElementById('progress-area');
const disc = document.getElementById('disc');
const currentTimeEl = document.getElementById('current-time');
const durationTimeEl = document.getElementById('total-duration');

// Songs List Array (Aap apne gano ke naam yahan badal sakte hain)
const songs = [
    { name: 'song1', title: 'Acoustic Breeze', artist: 'Bensound' },
    { name: 'song2', title: 'Summer Vibe', artist: 'Unknown Artist' },
    { name: 'song3', title: 'Chill Tune', artist: 'Creative Minds' }
];

let songIndex = 0;
let isPlaying = false;

// Initial Song Load
loadSong(songs[songIndex]);

function loadSong(song) {
    title.innerText = song.title;
    artist.innerText = song.artist;
    audio.src = `songs/${song.name}.mp3`;
}

// Play Logic
function playSong() {
    isPlaying = true;
    playBtn.innerText = '⏸'; // Change icon to pause
    disc.classList.add('rotating');
    audio.play();
}

// Pause Logic
function pauseSong() {
    isPlaying = false;
    playBtn.innerText = '▶'; // Change icon to play
    disc.classList.remove('rotating');
    audio.pause();
}

// Play/Pause Click Event
playBtn.addEventListener('click', () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

// Next Song Function
function nextSong() {
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songs[songIndex]);
    playSong();
}

// Previous Song Function
function prevSong() {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songs[songIndex]);
    playSong();
}

nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);

// Progress Bar aur Time Tracking Update Logic
audio.addEventListener('timeupdate', (e) => {
    const { duration, currentTime } = e.srcElement;
    
    // Bar Width % calculation
    if (duration) {
        const progressPercent = (currentTime / duration) * 100;
        progressBar.style.width = `${progressPercent}%`;

        // Total Duration format (Min:Sec)
        let durationMin = Math.floor(duration / 60);
        let durationSec = Math.floor(duration % 60);
        if (durationSec < 10) durationSec = `0${durationSec}`;
        durationTimeEl.innerText = `${durationMin}:${durationSec}`;
    }

    // Current Time format (Min:Sec)
    let currentMin = Math.floor(currentTime / 60);
    let currentSec = Math.floor(currentTime % 60);
    if (currentSec < 10) currentSec = `0${currentSec}`;
    currentTimeEl.innerText = `${currentMin}:${currentSec}`;
});

// Click on Progress Bar to Skip/Forward
progressArea.addEventListener('click', (e) => {
    const width = progressArea.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;

    if (duration) {
        audio.currentTime = (clickX / width) * duration;
    }
});

// Song Auto-Play Next when finished
audio.addEventListener('ended', nextSong);