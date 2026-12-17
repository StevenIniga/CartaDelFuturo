
const openEnvelope = document.getElementById("openEnvelope");
const intro = document.getElementById("intro");
const letter = document.getElementById("letter");
const messageText = document.getElementById("messageText");
const prevMessage = document.getElementById("prevMessage");
const nextMessage = document.getElementById("nextMessage");
const messageProgress = document.getElementById("messageProgress");
const photoInput = document.getElementById("photoInput");
const photoGrid = document.getElementById("photoGrid");
const restartButton = document.getElementById("restartButton");
const musicButton = document.getElementById("musicButton");
const musicLabel = document.getElementById("musicLabel");
const backgroundMusic = document.getElementById("backgroundMusic");

// Visor de fotografías
const imageModal = document.getElementById("imageModal");
const expandedImage = document.getElementById("expandedImage");
const closeModal = document.getElementById("closeModal");

const messages = [
  "Me gusta tu forma de ser, me gusta la forma en que ves el mundo y gracias a ti mis dias son menos grises.",
  "Cometi algo de lo que no me puedo perdonar nunca, siempre te recordare lo valiosa que eres.",
  "Quizás no siempre encuentre las palabras perfectas, pero quiero que sepas que tu presencia puede convertir un día común en uno extraordinario.",
  "Gracias por ser tú. Nunca dudes de lo mucho que vales y de todas las cosas bonitas que mereces.",
  "Que te agradezco mucho por darme otra oportunidad, por permitirme terminar este año con tu valiosa amistad.",
  "Nunca olvides lo mucho que te quiero y lo importante que eres para mí. 💗"
];

let currentMessage = 0;
let selectedMusicUrl = null;

// MENSAJES
function showMessage() {
  messageText.classList.remove("message-in");
  void messageText.offsetWidth;

  messageText.textContent = messages[currentMessage];
  messageText.classList.add("message-in");

  messageProgress.textContent =
    `${currentMessage + 1} / ${messages.length}`;

  prevMessage.disabled = currentMessage === 0;

  nextMessage.textContent =
    currentMessage === messages.length - 1
      ? "Volver al inicio ↻"
      : "Siguiente ✨";
}

nextMessage.addEventListener("click", () => {
  currentMessage =
    currentMessage === messages.length - 1
      ? 0
      : currentMessage + 1;

  showMessage();
});

prevMessage.addEventListener("click", () => {
  if (currentMessage > 0) {
    currentMessage--;
  }

  showMessage();
});

// ABRIR EL SOBRE
openEnvelope.addEventListener("click", () => {
  if (openEnvelope.classList.contains("opened")) return;

  openEnvelope.classList.add("opened");

  window.setTimeout(() => {
    intro.classList.add("hidden");
    letter.classList.remove("hidden");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, 1100);
});

// REINICIAR LA CARTA
restartButton.addEventListener("click", () => {
  letter.classList.add("hidden");
  intro.classList.remove("hidden");
  openEnvelope.classList.remove("opened");

  currentMessage = 0;
  showMessage();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// AGREGAR FOTOGRAFÍAS
photoInput.addEventListener("change", (event) => {
  const files = Array.from(event.target.files || []);

  if (!files.length) return;

  const empty = photoGrid.querySelector(".empty-photos");

  if (empty) {
    empty.remove();
  }

  files.forEach((file) => {
    if (!file.type.startsWith("image/")) return;

    const url = URL.createObjectURL(file);

    const card = document.createElement("figure");
    card.className = "photo-card";

    card.style.setProperty(
      "--tilt",
      `${(Math.random() * 4 - 2).toFixed(1)}deg`
    );

    const img = document.createElement("img");
    img.src = url;
    img.alt = "Fotografía de un recuerdo";

    const caption = document.createElement("figcaption");
    caption.className = "photo-caption";
    caption.textContent = file.name.replace(/\.[^.]+$/, "");

    const remove = document.createElement("button");
    remove.className = "remove-photo";
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", "Quitar fotografía");

    remove.addEventListener("click", () => {
      URL.revokeObjectURL(url);
      card.remove();

      if (!photoGrid.querySelector(".photo-card")) {
        photoGrid.innerHTML = `
          <div class="empty-photos">
            <span>♡</span>
            <p>Tus fotografías aparecerán aquí.</p>
            <small>Selecciona una o varias imágenes para comenzar.</small>
          </div>
        `;
      }
    });

    card.append(img, caption, remove);
    photoGrid.appendChild(card);
  });

  photoInput.value = "";
});

// MÚSICA
musicButton.addEventListener("click", async () => {
  if (!backgroundMusic.getAttribute("src")) {
    const picker = document.createElement("input");

    picker.type = "file";
    picker.accept = "audio/*";

    picker.onchange = () => {
      const file = picker.files && picker.files[0];

      if (!file) return;

      if (selectedMusicUrl) {
        URL.revokeObjectURL(selectedMusicUrl);
      }

      selectedMusicUrl = URL.createObjectURL(file);
      backgroundMusic.src = selectedMusicUrl;

      playMusic();
    };

    picker.click();
    return;
  }

  if (backgroundMusic.paused) {
    playMusic();
  } else {
    backgroundMusic.pause();
    musicLabel.textContent = "Reanudar música";
    musicButton.classList.remove("playing");
    musicButton.setAttribute("aria-label", "Reanudar música");
  }
});

async function playMusic() {
  try {
    await backgroundMusic.play();

    musicLabel.textContent = "Pausar música";
    musicButton.classList.add("playing");
    musicButton.setAttribute("aria-label", "Pausar música");
  } catch (error) {
    musicLabel.textContent = "Toca para reproducir";
  }
}

// CORAZONES FLOTANTES
const heartLayer = document.getElementById("floating-hearts");

function createHeart() {
  if (!heartLayer) return;

  const heart = document.createElement("span");

  heart.className = "floating-heart";
  heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${12 + Math.random() * 17}px`;
  heart.style.animationDuration = `${8 + Math.random() * 8}s`;

  heartLayer.appendChild(heart);

  window.setTimeout(() => heart.remove(), 17000);
}

window.setInterval(createHeart, 950);


// ======================================
// VISOR DE FOTOGRAFÍAS CON SUS FRASES
// ======================================

function openImageModal(image) {
  if (!imageModal || !expandedImage) return;

  // Mostrar imagen
  expandedImage.src = image.src;
  expandedImage.alt = image.alt || "Fotografía ampliada";

  // Obtener la frase de la tarjeta
  const card = image.closest(".photo-card");
  const caption = card?.querySelector(".photo-caption");

  // Mostrar frase
  if (expandedCaption) {
    expandedCaption.textContent = caption
      ? caption.textContent.trim()
      : "";
  }

  imageModal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeImageModal() {
  if (!imageModal || !expandedImage) return;

  imageModal.classList.remove("active");
  expandedImage.removeAttribute("src");

  if (expandedCaption) {
    expandedCaption.textContent = "";
  }

  document.body.style.overflow = "";
}

// Detectar clic en cualquier fotografía
document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;

  const image = event.target.closest(".photo-card img");

  if (image) {
    openImageModal(image);
  }
});

// Cerrar con la X
if (closeModal) {
  closeModal.addEventListener("click", closeImageModal);
}

// Cerrar al pulsar el fondo oscuro
if (imageModal) {
  imageModal.addEventListener("click", (event) => {
    if (event.target === imageModal) {
      closeImageModal();
    }
  });
}

// Cerrar con Escape
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeImageModal();
  }
});

// INICIAR
showMessage();
