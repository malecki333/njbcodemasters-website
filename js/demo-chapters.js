(() => {
  const cards = [...document.querySelectorAll('[data-demo-video]')];
  if (!cards.length) return;

  let apiPromise;
  const loadYouTubeApi = () => {
    if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
    if (apiPromise) return apiPromise;
    apiPromise = new Promise((resolve, reject) => {
      const previousReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof previousReady === 'function') previousReady();
        resolve(window.YT);
      };
      let script = document.querySelector('script[data-youtube-iframe-api]');
      if (!script) {
        script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        script.dataset.youtubeIframeApi = 'true';
        script.onerror = () => reject(new Error('YouTube IFrame API failed to load'));
        document.head.appendChild(script);
      }
    });
    return apiPromise;
  };

  cards.forEach((card) => {
    const iframe = card.querySelector('iframe');
    const buttons = [...card.querySelectorAll('[data-chapter-seconds]')];
    const status = card.querySelector('.demo-video__player-status');
    let player;
    let ready = false;
    let pendingSeek = null;

    const setStatus = (message) => { if (status) status.textContent = message; };
    const selectButton = (button) => {
      buttons.forEach((item) => item.removeAttribute('aria-current'));
      button.setAttribute('aria-current', 'location');
    };

    buttons.forEach((button) => {
      button.addEventListener('click', async () => {
        const seconds = Number(button.dataset.chapterSeconds);
        if (!Number.isFinite(seconds) || seconds < 0) return;
        selectButton(button);
        if (ready && player) {
          player.seekTo(seconds, true);
          return;
        }
        pendingSeek = seconds;
        setStatus(card.dataset.loadingMessage || 'Loading chapter controls.');
        try {
          const YT = await loadYouTubeApi();
          if (player || !iframe || !YT || !YT.Player) return;
          player = new YT.Player(iframe, {
            events: {
              onReady: () => {
                ready = true;
                setStatus(card.dataset.instructionMessage || '');
                if (pendingSeek !== null) {
                  player.seekTo(pendingSeek, true);
                  pendingSeek = null;
                }
              },
              onError: () => setStatus(card.dataset.errorMessage || 'Chapter controls are unavailable.')
            }
          });
        } catch {
          setStatus(card.dataset.errorMessage || 'Chapter controls are unavailable.');
        }
      });
    });
  });
})();

