// Flash Card — Unsolved with Boostrap Starter code

(function () {
  'use strict';

  // Starter data (You can replace with your own topic)
  var cards = [
    { front: `What is Lightning McQueen's racing number?`, back: '95' },
    { front: 'How many Piston Cups does Lightning have?', back: '7' },
    { front: 'What is the movie Cars really about?', back: "Finding community, and slowing down life to look around you and find joy." }
  ];

  // State
  var current = 0;
  var showingFront = true;

  // Elements
  var flashcardEl = document.getElementById('flashcard');
  var cardTextEl = document.getElementById('card-text');
  var prevBtn = document.getElementById('prev-btn');
  var nextBtn = document.getElementById('next-btn');
  var flipBtn = document.getElementById('flip-btn');

  // Optional UI
  var counterEl = document.getElementById('counter');
  var progressBarEl = document.getElementById('progress-bar');
  var percentLabelEl = document.getElementById('percent-label');
  var sideBadgeEl = document.getElementById('side-badge');

  // --- Render function (front/back text + basic counter) ---
  function render() {
    var c = cards[current];
    cardTextEl.textContent = showingFront ? c.front : c.back;

    // Counter is implemented so you can see effect of prev/next
    if (counterEl) {
      // Cards are 0-indexed so we need to add 1 to be human readable
      var currentCardNum = current + 1;
      var totalNum = cards.length;
      counterEl.textContent = currentCardNum + ' of ' + totalNum;
    }

    // TODO: Update progress width (percent complete)
    if (progressBarEl) {
      var currentCardNum = current + 1;
      var totalNum = cards.length;
      var progressPercent = currentCardNum / totalNum * 100;

      progressBarEl.style = "width: " + progressPercent + "%";
    }

    // Update the progress %
    if (percentLabelEl) {
      var currentCardNum = current + 1;
      var totalNum = cards.length;
      var progressPercentRounded = ((currentCardNum / totalNum) * 100).toFixed(1);

      percentLabelEl.textContent = progressPercentRounded + "%";
    }
  
    // TODO: Update side badge to "Front" / "Back"
    if (sideBadgeEl) {
      sideBadgeEl.textContent = showingFront ? "Front" : "Back";
    }
  }

  // --- Prev/Next: fully implemented with wrap-around ---
  function goNext() {
    current = (current + 1) % cards.length; // wrap to 0
    showingFront = true; // reset to front when moving to a new card
    render();
  }

  function goPrev() {
    current = (current - 1 + cards.length) % cards.length; // wrap to last
    showingFront = true; // reset to front when moving to a new card
    render();
  }

  // --- Events: Prev/Next wired for students to build on ---
  nextBtn.addEventListener('click', function () {
    goNext();
  });

  prevBtn.addEventListener('click', function () {
    goPrev();
  });

  // TODO: Flip behavior (click card or Flip button to toggle front/back)
  function goFlip() {
    showingFront = !showingFront;
    render();
  }

  flipBtn.addEventListener('click', function () {
    goFlip();
  });
  // TODO: Keyboard shortcuts: ArrowRight = next, ArrowLeft = prev, Space/Enter = flip
  document.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowRight') {
      goNext();
    } else if (event.key === 'ArrowLeft') {
      goPrev();
    } else if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      goFlip();
    }
  });
  // Initial render
  render();
})();
