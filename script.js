document.addEventListener("DOMContentLoaded", () => {

  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const modal = document.getElementById("loveModal");
  const flowersContainer = document.querySelector(".flowers");
  const bgMusic = document.getElementById("bgMusic");

  // CEK PENTING (DEBUG AMAN)
  if (!yesBtn || !noBtn || !modal || !flowersContainer || !bgMusic) {
    console.error("❌ Ada element yang belum ketemu di HTML");
    return;
  }

  // volume lembut
  bgMusic.volume = 0.4;

  // ‘No’ Button kabur
  noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - noBtn.clientWidth);
    const y = Math.random() * (window.innerHeight - noBtn.clientHeight);
    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
  });

  // ‘Yes’ Button
  yesBtn.addEventListener("click", () => {

    // 🎵 PLAY MUSIK (SEKARANG PASTI JALAN)
    bgMusic.play().catch(err => {
      console.warn("Audio gagal diputar:", err);
    });

    // 🌸 BUNGA
    startFlowers();

    // 💌 MODAL
    setTimeout(() => {
      modal.style.display = "flex";
    }, 800);

  }, { once: true });

  // 🌸 FUNCTION BUNGA
  function startFlowers() {
    for (let i = 0; i < 25; i++) {
      const flower = document.createElement("div");
      flower.className = "flower";
      flower.innerHTML = "🌸";
      flower.style.left = Math.random() * 100 + "vw";
      flower.style.animationDuration = 2 + Math.random() * 3 + "s";

      flowersContainer.appendChild(flower);

      setTimeout(() => flower.remove(), 5000);
    }
  }

});
