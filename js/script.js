document.addEventListener("DOMContentLoaded", () => {
  const video = document.getElementById('heroVideo');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const fullscreenBtn = document.getElementById('fullscreenBtn');

  // Play/Pause button
  playPauseBtn.addEventListener('click', () => {
    if(video.paused){
      video.play().catch(err => console.error(err));
      playPauseBtn.textContent = '❚❚'; // Pause icon
    } else {
      video.pause();
      playPauseBtn.textContent = '▶'; // Play icon
    }
  });

});
