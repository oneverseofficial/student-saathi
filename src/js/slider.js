export function initializeSlider(track, progressFill) {
  if (!track || !progressFill) return;

  const updateProgress = () => {
    const maxScroll = track.scrollWidth - track.clientWidth;
    const progress = maxScroll <= 0 ? 1 : track.scrollLeft / maxScroll;
    const visibleFraction = track.scrollWidth === 0 ? 1 : track.clientWidth / track.scrollWidth;
    const width = Math.min(100, Math.max(visibleFraction * 100, 25));
    progressFill.style.width = `${width}%`;
    progressFill.style.transform = `translateX(${progress * (100 - width) / width}%)`;
  };

  track.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  return {
    scroll(direction) {
      const card = track.querySelector(".popular-card");
      const distance = card ? card.getBoundingClientRect().width + 13 : track.clientWidth * 0.8;
      track.scrollBy({ left: direction * distance, behavior: "smooth" });
    },
  };
}
