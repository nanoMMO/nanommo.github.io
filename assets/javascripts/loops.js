// A looping video waits for a click when the visitor's system asks for less motion.
if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (const video of document.querySelectorAll("video[autoplay]")) {
    video.autoplay = false;
    video.pause();
    video.controls = true;
  }
}
