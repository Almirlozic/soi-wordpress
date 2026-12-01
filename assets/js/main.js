//soi js
// Sticky header: tilføjer klassen .is-scrolled, når man har scrollet ned
const header = document.querySelector(".wp-site-blocks > :first-child");

if (header) {
  const opdaterHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 800);
  };
  opdaterHeader();
  window.addEventListener("scroll", opdaterHeader, { passive: true });
}

// ---------- Our stones: popup med info om stenen ----------
// ai har hjulpet med at lave denne kode, som er en del af vores "Our stones"-funktionalitet. Den viser en popup med info om stenen, når man klikker på den.
const stones = document.querySelectorAll(".soi-stone");

if (stones.length) {
  // Én popup (dialog), som genbruges til alle sten
  const dialog = document.createElement("dialog");
  dialog.className = "soi-stone-dialog";
  dialog.setAttribute("aria-label", "Information om stenen");
  dialog.innerHTML =
    '<button class="soi-stone-dialog__close" aria-label="Luk">×</button>' +
    '<div class="soi-stone-dialog__content"></div>';
  document.body.appendChild(dialog);

  const content = dialog.querySelector(".soi-stone-dialog__content");
  const closeBtn = dialog.querySelector(".soi-stone-dialog__close");

  const openStone = (stone) => {
    const info = stone.querySelector(".soi-stone-info");
    const img = stone.querySelector("img");
    if (!info) return;

    content.innerHTML = "";

    if (img) {
      const bigImg = img.cloneNode();
      bigImg.removeAttribute("width");
      bigImg.removeAttribute("height");
      bigImg.removeAttribute("style");
      bigImg.className = "soi-stone-dialog__img";
      content.appendChild(bigImg);
    }

    content.appendChild(info.cloneNode(true));
    dialog.showModal();
    closeBtn.focus();
  };

  stones.forEach((stone) => {
    stone.setAttribute("tabindex", "0");
    stone.setAttribute("role", "button");

    stone.addEventListener("click", () => openStone(stone));

    stone.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openStone(stone);
      }
    });
  });

  closeBtn.addEventListener("click", () => dialog.close());

  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
}
