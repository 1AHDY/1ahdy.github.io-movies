const video = document.getElementById("videoPlayer");
const seekBar = document.getElementById("seekBar");

function playVideo() {
    video.play();
}

function pauseVideo() {
    video.pause();
}

function stopVideo() {
    video.pause();
    video.currentTime = 0;
}

function fullScreen() {
    if (video.requestFullscreen) {
        video.requestFullscreen();
    }
}


video.addEventListener("timeupdate", () => {
    seekBar.value = (video.currentTime / video.duration) * 100;
});


seekBar.addEventListener("input", () => {
    video.currentTime = (seekBar.value / 100) * video.duration;
});