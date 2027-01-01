/* ========== FLOATING MUSIC PLAYER ========== */
const musicToggle = document.getElementById('musicToggle');
const musicWidget = document.getElementById('musicWidget');
const musicPlayer = document.getElementById('musicPlayer');

if (musicToggle && musicWidget && musicPlayer) {
  let musicOpen = false;

  const savedState = localStorage.getItem('musicState');
  if (savedState) {
    try {
      const state = JSON.parse(savedState);
      if (state.playing && typeof state.currentTime === 'number') {
        musicPlayer.currentTime = state.currentTime;
        musicPlayer.play().then(() => {
          musicOpen = false;
          musicToggle.classList.add('playing');
        }).catch(() => {});
      }
    } catch {
      localStorage.removeItem('musicState');
    }
  }

  setInterval(() => {
    const state = {
      playing: !musicPlayer.paused && !musicPlayer.ended,
      currentTime: musicPlayer.currentTime,
    };
    localStorage.setItem('musicState', JSON.stringify(state));
  }, 2000);

  musicToggle.addEventListener('click', (e) => {
    e.stopPropagation();

    if (!musicOpen) {
      musicOpen = true;
      musicWidget.classList.add('open');
      musicToggle.classList.add('playing');
      musicToggle.innerHTML = '<i class="fas fa-times"></i>';
      musicPlayer.play().catch(() => {});
    } else {
      musicOpen = false;
      musicWidget.classList.remove('open');
      musicToggle.classList.remove('playing');
      musicToggle.innerHTML = '<i class="fas fa-music"></i>';
      musicPlayer.pause();
      musicPlayer.currentTime = 0;
      localStorage.removeItem('musicState');
    }
  });

  document.addEventListener('click', (e) => {
    if (
      musicOpen &&
      !musicWidget.contains(e.target) &&
      !musicToggle.contains(e.target)
    ) {
      musicOpen = false;
      musicWidget.classList.remove('open');
      if (musicPlayer.paused) {
        musicToggle.classList.remove('playing');
      }
      musicToggle.innerHTML = '<i class="fas fa-music"></i>';
    }
  });
}
