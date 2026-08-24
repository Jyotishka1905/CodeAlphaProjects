// ==========================================
// MUSIC PLAYER
// ==========================================


// ------------------------------------------
// DOM ELEMENTS
// ------------------------------------------

const audioPlayer =
    document.getElementById("audioPlayer");

const albumArt =
    document.getElementById("albumArt");

const albumContainer =
    document.querySelector(".album-container");

const songTitle =
    document.getElementById("songTitle");

const artistName =
    document.getElementById("artistName");

const playBtn =
    document.getElementById("playBtn");

const previousBtn =
    document.getElementById("previousBtn");

const nextBtn =
    document.getElementById("nextBtn");

const progressBar =
    document.getElementById("progressBar");

const currentTime =
    document.getElementById("currentTime");

const duration =
    document.getElementById("duration");

const volumeBar =
    document.getElementById("volumeBar");

const volumeValue =
    document.getElementById("volumeValue");

const playlistItems =
    document.getElementById("playlistItems");

const songCount =
    document.getElementById("songCount");

const autoplayBtn =
    document.getElementById("autoplayBtn");


// ------------------------------------------
// SONG DATA
// ------------------------------------------

const songs = [

    {
        title: "Morning Breeze",
        artist: "My Playlist",
        src: "music/song1.mp3",
        cover: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80"
    },

    {
        title: "Peaceful Moments",
        artist: "My Playlist",
        src: "music/song2.mp3",
        cover: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=80"
    },

    {
        title: "Nature Walk",
        artist: "My Playlist",
        src: "music/song3.mp3",
        cover: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80"
    },

    {
        title: "Quiet Evening",
        artist: "My Playlist",
        src: "music/song4.mp3",
        cover: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
    },
     {
        title: "Ocean Waves",
        artist: "My Playlist",
        src: "music/song5.mp3",
        cover: "https://plus.unsplash.com/premium_photo-1711434824963-ca894373272e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bmF0dXJlfGVufDB8fDB8fHww"
    },
    {
        title: "Rainy Day",
        artist: "My Playlist",
        src: "music/song6.mp3",
        cover: "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fG5hdHVyZXxlbnwwfHwwfHx8MA%3D%3D"
    },
     {
        title: "Flowers in Bloom",
        artist: "My Playlist",
        src: "music/song7.mp3",
        cover: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDh8fG5hdHVyZXxlbnwwfHwwfHx8MA%3D%3D"
    }

];
// VARIABLES
// ------------------------------------------

let currentSongIndex = 0;

let isPlaying = false;

let autoplay = false;


// ------------------------------------------
// INITIALIZE
// ------------------------------------------

songCount.textContent =
    `${songs.length} Songs`;

createPlaylist();

loadSong(currentSongIndex);

function resetProgress() {
    progressBar.value = 0;
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";
}

// ------------------------------------------
// LOAD SONG
// ------------------------------------------

function loadSong(index) {

    const song = songs[index];

    songTitle.textContent =
        song.title;

    artistName.textContent =
        song.artist;

    albumArt.src =
        song.cover;

    albumArt.alt =
        `${song.title} album artwork`;

    audioPlayer.src =
        song.src;

    updatePlaylist();

    resetProgress();
}


// ------------------------------------------
// CREATE PLAYLIST
// ------------------------------------------

function createPlaylist() {

    playlistItems.innerHTML = "";

    songs.forEach((song, index) => {

        const item =
            document.createElement("div");

        item.classList.add(
            "playlist-item"
        );

        item.innerHTML = `

            <span class="song-number">
                ${index + 1}
            </span>

            <img
                class="playlist-art"
                src="${song.cover}"
                alt="${song.title}"
            >

            <div class="playlist-info">

                <h3>
                    ${song.title}
                </h3>

                <p>
                    ${song.artist}
                </p>

            </div>

        `;

        item.addEventListener(
            "click",
            () => {

                currentSongIndex = index;

                loadSong(
                    currentSongIndex
                );

                playSong();

            }
        );

        playlistItems.appendChild(item);

    });

}


// ------------------------------------------
// UPDATE PLAYLIST
// ------------------------------------------

function updatePlaylist() {

    const items =
        document.querySelectorAll(
            ".playlist-item"
        );

    items.forEach(
        (item, index) => {

            item.classList.toggle(
                "active",
                index === currentSongIndex
            );

        }
    );

}


// ------------------------------------------
// PLAY SONG
// ------------------------------------------

function playSong() {

    audioPlayer
        .play()
        .then(() => {

            isPlaying = true;

            playBtn.textContent = "⏸";

            albumContainer
                .classList.add("playing");

        })
        .catch(error => {

            console.log(
                "Audio could not be played:",
                error
            );

        });

}


// ------------------------------------------
// PAUSE SONG
// ------------------------------------------

function pauseSong() {

    audioPlayer.pause();

    isPlaying = false;

    playBtn.textContent = "▶";

    albumContainer
        .classList.remove("playing");

}


// ------------------------------------------
// PLAY / PAUSE
// ------------------------------------------

playBtn.addEventListener(
    "click",
    () => {

        if (isPlaying) {

            pauseSong();

        } else {

            playSong();

        }

    }
);


// ------------------------------------------
// NEXT SONG
// ------------------------------------------

function nextSong() {

    currentSongIndex++;

    if (
        currentSongIndex >=
        songs.length
    ) {

        currentSongIndex = 0;

    }

    loadSong(currentSongIndex);

    playSong();

}


// ------------------------------------------
// PREVIOUS SONG
// ------------------------------------------

function previousSong() {

    currentSongIndex--;

    if (
        currentSongIndex < 0
    ) {

        currentSongIndex =
            songs.length - 1;

    }

    loadSong(currentSongIndex);

    playSong();

}


// ------------------------------------------
// NEXT BUTTON
// ------------------------------------------

nextBtn.addEventListener(
    "click",
    nextSong
);


// ------------------------------------------
// PREVIOUS BUTTON
// ------------------------------------------

previousBtn.addEventListener(
    "click",
    previousSong
);


// ------------------------------------------
// AUDIO TIME UPDATE
// ------------------------------------------

audioPlayer.addEventListener(
    "timeupdate",
    () => {

        if (
            !audioPlayer.duration
        ) {
            return;
        }

        const percentage =
            (
                audioPlayer.currentTime /
                audioPlayer.duration
            ) * 100;

        progressBar.value =
            percentage;

        currentTime.textContent =
            formatTime(
                audioPlayer.currentTime
            );

    }
);


// ------------------------------------------
// LOAD DURATION
// ------------------------------------------
audioPlayer.addEventListener("error", () => {

    console.error("Audio error:", audioPlayer.error);

    alert(
        "The audio file could not be played. Check the file format, filename, and music folder."
    );

});
audioPlayer.addEventListener(
    "loadedmetadata",
    () => {

        duration.textContent =
            formatTime(
                audioPlayer.duration
            );

    }
);


// ------------------------------------------
// PROGRESS BAR
// ------------------------------------------

progressBar.addEventListener(
    "input",
    () => {

        if (
            !audioPlayer.duration
        ) {
            return;
        }

        const newTime =
            (
                progressBar.value /
                100
            ) *
            audioPlayer.duration;

        audioPlayer.currentTime =
            newTime;

    }
);


// ------------------------------------------
// VOLUME
// ------------------------------------------

volumeBar.addEventListener(
    "input",
    () => {

        audioPlayer.volume =
            volumeBar.value;

        const percentage =
            Math.round(
                volumeBar.value * 100
            );

        volumeValue.textContent =
            `${percentage}%`;

    }
);


// ------------------------------------------
// AUTOPLAY
// ------------------------------------------

autoplayBtn.addEventListener(
    "click",
    () => {

        autoplay =
            !autoplay;

        if (autoplay) {

            autoplayBtn.textContent =
                "Autoplay: ON";

        } else {

            autoplayBtn.textContent =
                "Autoplay: OFF";

        }

    }
);


// ------------------------------------------
// SONG ENDED
// ------------------------------------------

audioPlayer.addEventListener(
    "ended",
    () => {

        isPlaying = false;

        playBtn.textContent = "▶";

        albumContainer
            .classList.remove("playing");


        if (autoplay) {

            nextSong();

        }

    }
);


// ------------------------------------------
// FORMAT TIME
// ------------------------------------------

function formatTime(seconds) {

    if (
        isNaN(seconds) ||
        seconds < 0
    ) {

        return "0:00";

    }

    const minutes =
        Math.floor(
            seconds / 60
        );

    const remainingSeconds =
        Math.floor(
            seconds % 60
        );

    return `${minutes}:${remainingSeconds
        .toString()
        .padStart(2, "0")}`;

}


// ------------------------------------------
// KEYBOARD CONTROLS
// ------------------------------------------

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.target.tagName ===
            "INPUT"
        ) {
            return;
        }


        if (
            event.code ===
            "Space"
        ) {

            event.preventDefault();

            if (isPlaying) {

                pauseSong();

            } else {

                playSong();

            }

        }


        if (
            event.code ===
            "ArrowRight"
        ) {

            nextSong();

        }


        if (
            event.code ===
            "ArrowLeft"
        ) {

            previousSong();

        }

    }
);