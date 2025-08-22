console.log("js.js is loaded");

window.playSong = function () {
    console.log("Play button clicked");

    var audio = document.getElementById("audioPlayer");

    if (!audio) {
        console.error("Audio element not found");
        return;
    }

    audio.muted = false;
    audio.play()
        .then(() => {
            console.log("Audio playing...");
        })
        .catch((error) => {
            console.error("Audio play failed:", error.message);
            alert("Audio play blocked or file missing");
        });
};
