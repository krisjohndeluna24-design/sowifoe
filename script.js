
const envelope = document.getElementById("openLetter");
const modal = document.getElementById("letterModal");
const closeBtn = document.getElementById("closeLetter");
const backdrop = document.getElementById("closeBackdrop");
const hint = document.getElementById("tapHint");
const sweetTrack = document.getElementById("sweetTrack");

let musicStarted = false;

// Plays Sweet by Lana Del Rey after the envelope is tapped.
// Place sweet.mp3 in the same folder as index.html.

async function startSweetMusic() {
  if (musicStarted) return;

  try {
    sweetTrack.volume = 0.65;

    await sweetTrack.play();

    musicStarted = true;

  } catch (error) {

    hint.innerHTML =
      'Tap again to play the music <span>♡</span>';

    console.warn(
      "Music could not start. Check that sweet.mp3 is in the project folder.",
      error
    );
  }
}

// OPEN LETTER

function openLetter() {

  envelope.classList.add("open");

  hint.innerHTML =
    "For you, with all my heart <span>♡</span>";

  startSweetMusic();

  window.setTimeout(() => {

    modal.classList.add("visible");

    modal.setAttribute("aria-hidden", "false");

    closeBtn.focus();

  }, 450);
}

// CLOSE LETTER

function closeLetter() {

  modal.classList.remove("visible");

  modal.setAttribute("aria-hidden", "true");

  envelope.classList.remove("open");

  hint.innerHTML =
    'A letter for you <span>♡</span><br><small>tap the envelope to open</small>';
}

// EVENTS

envelope.addEventListener("click", openLetter);

closeBtn.addEventListener("click", closeLetter);

backdrop.addEventListener("click", closeLetter);

document.addEventListener("keydown", (event) => {

  if (
    event.key === "Escape" &&
    modal.classList.contains("visible")
  ) {
    closeLetter();
  }

});
