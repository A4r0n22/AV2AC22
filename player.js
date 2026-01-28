function getAudio(id) {
    return document.getElementById(id);
}

function playAudio(id) {
    getAudio(id).play();
}

function pauseAudio(id) {
    getAudio(id).pause();
}

function volumeUp(id) {
    const audio = getAudio(id);
    if (audio.volume < 1) audio.volume += 0.1;
}

function volumeDown(id) {
    const audio = getAudio(id);
    if (audio.volume > 0) audio.volume -= 0.1;
}

function forward(id) {
    getAudio(id).currentTime += 5;
}

function rewind(id) {
    getAudio(id).currentTime -= 5;
}

function speedUp(id) {
    getAudio(id).playbackRate += 0.25;
}

function speedDown(id) {
    const audio = getAudio(id);
    if (audio.playbackRate > 0.25) audio.playbackRate -= 0.25;
}

function toggleMute(id) {
    const audio = getAudio(id);
    audio.muted = !audio.muted;
}
