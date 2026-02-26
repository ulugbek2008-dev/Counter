let progress = 0;

function increaseProgress() {
    if (progress < 100) {
        progress += 10;
        updateProgress();
    }
}

function resetProgress() {
    progress = 0;
    updateProgress();
}

function updateProgress() {
    const progressBar = document.getElementById("progressBar");
    const percentText = document.getElementById("percent");

    progressBar.style.width = progress + "%";
    percentText.textContent = progress + "%";
}




//settimeout -- biron bir ishni malum bir vaqt otkazish uchun ishlatailadi 