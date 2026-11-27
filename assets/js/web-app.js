(() => {
  const videos = [...document.querySelectorAll('.web-app-card video')];
  const fitVideoHeights = () => {
    const sizes = videos.map((video) => {
      const frame = video.closest('.web-app-card__media');
      return {
        aspectRatio: video.videoWidth / video.videoHeight,
        width: frame.clientWidth - 28,
        height: frame.clientHeight - 28
      };
    });
    if (sizes.some(({ aspectRatio }) => !Number.isFinite(aspectRatio) || aspectRatio <= 0)) return;
    const sharedHeight = Math.min(...sizes.map(({ aspectRatio, width, height }) => Math.min(height, width / aspectRatio)));
    videos.forEach((video) => video.style.setProperty('--web-app-video-height', `${sharedHeight}px`));
  };
  videos.forEach((video) => video.addEventListener('loadedmetadata', fitVideoHeights));
  window.addEventListener('resize', fitVideoHeights, { passive: true });

  const card = document.querySelector('[data-palmier-slideshow]');
  const trigger = card?.querySelector('.web-app-card__media');
  const video = trigger?.querySelector('video');
  const dots = card?.querySelector('.web-app-card__dots');
  const navigation = card?.querySelector('.web-app-card__navigation');
  if (!trigger || !card || !video || !dots || !navigation) return;

  const slides = [
    ['Coffee', 'coffee.m4v'],
    ['Food', 'food.m4v'],
    ['Hours & Location', 'hours:location.m4v'],
    ['Cocktails & Iced Drinks', 'cocktails:iceddrinks.m4v'],
    ['Coffee Shelf', 'cofffeeshelf.m4v']
  ];
  const sourceFor = (file) => `assets/img/Graphic%20Design/Palmier/Website%20Videos/${encodeURIComponent(file)}`;
  let currentSlide = 0;

  slides.forEach(([label], index) => {
    const dot = document.createElement('button');
    dot.className = 'web-app-card__dot';
    dot.type = 'button';
    dot.setAttribute('aria-label', `Show ${label} slide`);
    dot.addEventListener('click', () => showSlide(index));
    dots.append(dot);
  });

  const updateSlide = () => {
    video.src = sourceFor(slides[currentSlide][1]);
    video.load();
    video.setAttribute('aria-label', `${slides[currentSlide][0]} preview of the Café Palmier website`);
    dots.querySelectorAll('.web-app-card__dot').forEach((dot, index) => {
      if (index === currentSlide) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  };

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    updateSlide();
  }

  navigation.querySelectorAll('[data-slide-direction]').forEach((button) => {
    button.addEventListener('click', () => showSlide(currentSlide + Number(button.dataset.slideDirection)));
  });
  updateSlide();
})();
