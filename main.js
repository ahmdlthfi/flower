onload = () => {
    const c = setTimeout(() => {
      document.body.classList.remove("not-loaded");
      clearTimeout(c);
    }, 1000);
  };

  function playMusic() {
    const bgm = document.getElementById("bgm");
    bgm.muted = false;
    bgm.play();
}
