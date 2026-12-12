// Fullscreen button for the game area
const gameScreen = document.querySelector("#game-screen");
const fullscreenButton = document.querySelector("#game-fullscreen");

fullscreenButton.addEventListener("click", function () {

    if (!document.fullscreenElement) {
        gameScreen.requestFullscreen();
    } else {
        document.exitFullscreen();
    }

});
