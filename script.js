const navToggle = document.getElementById('navToggle');
const navPanel = document.getElementById('navPanel');
const navBackdrop = document.getElementById('navBackdrop');

function openNav(){
  navPanel.classList.add('is-open');
  navBackdrop.classList.add('is-open');
  navToggle.classList.add('is-open');
  navToggle.setAttribute('aria-expanded', 'true');
  navToggle.setAttribute('aria-label', 'Close menu');
  navPanel.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeNav(){
  navPanel.classList.remove('is-open');
  navBackdrop.classList.remove('is-open');
  navToggle.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open menu');
  navPanel.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

navToggle.addEventListener('click', () => {
  navPanel.classList.contains('is-open') ? closeNav() : openNav();
});

navBackdrop.addEventListener('click', closeNav);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeNav();
});

navPanel.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));

// Close the panel if the viewport grows back to desktop width
window.addEventListener('resize', () => {
  if (window.innerWidth >= 900) closeNav();
});

/* ============================================================
   Contact Form — Validation & Handling
   ============================================================ */
(function(){
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nameInput    = document.getElementById('formName');
  const emailInput   = document.getElementById('formEmail');
  const phoneInput   = document.getElementById('formPhone');
  const subjectInput = document.getElementById('formSubject');
  const messageInput = document.getElementById('formMessage');
  const successMsg   = document.getElementById('formSuccess');

  const fields = [
    { el: nameInput,    errorId: 'nameError'    },
    { el: emailInput,   errorId: 'emailError'   },
    { el: subjectInput, errorId: 'subjectError'  },
    { el: messageInput, errorId: 'messageError'  },
  ];

  // Real-time validation on blur
  fields.forEach(({ el }) => {
    el.addEventListener('blur', () => validateField(el));
    el.addEventListener('input', () => {
      if (el.parentElement.classList.contains('has-error')) {
        validateField(el);
      }
    });
  });

  function validateField(el) {
    const group = el.parentElement;
    let valid = true;

    if (el.hasAttribute('required') && !el.value.trim()) {
      valid = false;
    }

    if (el.type === 'email' && el.value.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(el.value.trim())) valid = false;
    }

    if (valid) {
      group.classList.remove('has-error');
    } else if (el.hasAttribute('required') || el.type === 'email') {
      group.classList.add('has-error');
    }

    return valid;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Hide any previous success message
    successMsg.classList.remove('is-visible');

    // Validate all required fields
    let allValid = true;
    fields.forEach(({ el }) => {
      if (!validateField(el)) allValid = false;
    });

    if (!allValid) {
      // Scroll to the first error
      const firstError = document.querySelector('.form-group.has-error');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstError.querySelector('input, select, textarea').focus();
      }
      return;
    }

// ── Send via EmailJS ──
    const submitBtn = form.querySelector('.form-submit');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Sending…';
    submitBtn.disabled = true;

const templateParams = {
      from_name: document.getElementById('formName').value,
      from_email: document.getElementById('formEmail').value,
      reply_to: document.getElementById('formEmail').value,
      phone: document.getElementById('formPhone').value,
      subject: document.getElementById('formSubject').value,
      message: document.getElementById('formMessage').value,
    };

emailjs.send('service_gc2oufn', 'template_hcpvqgg', templateParams)
      .then(() => {
        successMsg.classList.add('is-visible');
        form.reset();
        document.querySelectorAll('.form-group.has-error').forEach(g => g.classList.remove('has-error'));
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
      })
      .catch(() => {
alert('Oops! Something went wrong. Please try again or email us directly at info.maossaley@gmail.com.');
      })
      .finally(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      });
  });
})();

// Prevent browsers from jumping to scroll positions on refresh
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

document.addEventListener("DOMContentLoaded", () => {
  const heroSection = document.querySelector(".steam-hero");

  if (!heroSection) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Add class to trigger animation when scrolled into view
          entry.target.classList.add("in-view");
        } else {
          // Remove class when user scrolls away, resetting it for next time
          entry.target.classList.remove("in-view");
        }
      });
    },
    {
      /* rootMargin ensures it ONLY animates 
         when the section is 100px inside the visible viewport */
      rootMargin: "0px 0px -100px 0px",
      threshold: 0.1
    }
  );

  observer.observe(heroSection);
});





/* ==========================FOUNDATIONS SECTION==================================*/
document.addEventListener("DOMContentLoaded", () => {
  const foundationsSection = document.querySelector(".foundations");

  if (!foundationsSection) return;

  const observer = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observerInstance.unobserve(entry.target); // Runs ONLY ONCE
        }
      });
    },
    {
      rootMargin: "0px 0px -80px 0px",
      threshold: 0.15
    }
  );

  observer.observe(foundationsSection);
});

function resetLocationNoteAnimation() {
  const noteLabel = document.querySelector('.location-note .note-label');
  const noteInner = document.querySelector('.location-note-inner');
  [noteLabel, noteInner].forEach((el) => {
    if (!el) return;
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = '';
  });
}

window.addEventListener('pageshow', resetLocationNoteAnimation);
window.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    resetLocationNoteAnimation();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const locationNote = document.querySelector('.location-note');
  if (!locationNote) return;

  const noteInner = locationNote.querySelector('.location-note-inner');
  const noteLabel = locationNote.querySelector('.note-label');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        noteInner?.classList.add('in-view');
        noteLabel?.classList.add('in-view');
      } else {
        noteInner?.classList.remove('in-view');
        noteLabel?.classList.remove('in-view');
      }
    });
  }, {
    threshold: 0.25
  });

  observer.observe(locationNote);
});

document.addEventListener('DOMContentLoaded', () => {
  const revealElements = document.querySelectorAll(
    '.block-head, .split .panel, .objective-card, .teaching-grid .card, .block .grid .card, .activity-list li'
  );

  if (!revealElements.length) return;

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
      rootMargin: '0px 0px -80px 0px',
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
});



/*=======================================Staff=======================*/
/* =========================================================
   TEACHER LANGUAGE TOGGLE
   ========================================================= */

document.querySelectorAll(".teacher-language-toggle").forEach(button => {

  button.addEventListener("click", function () {

    const card = this.closest(".teacher-card");
    const description = card.querySelector(".teacher-description");

    if (this.textContent.trim() === "العربية") {

      // Save English text
      description.dataset.english = description.textContent.trim();

      // Replace with Arabic
      description.textContent = description.dataset.arabic;

      // Arabic direction
      description.setAttribute("dir", "rtl");

      // Change button
      this.textContent = "English";

    } else {

      // Replace with English
      description.textContent = description.dataset.english;

      // Back to normal direction
      description.removeAttribute("dir");

      // Change button
      this.textContent = "العربية";

    }

  });

});

document.addEventListener("DOMContentLoaded", function () {

  const educatorsSection = document.querySelector(".educators-section");

  if (!educatorsSection) return;

  const teacherCards =
    educatorsSection.querySelectorAll(".teacher-card");

  const observer = new IntersectionObserver(
    function (entries, observer) {

      entries.forEach(function (entry) {

        if (entry.isIntersecting) {

          teacherCards.forEach(function (card) {
            card.classList.add("animate-in");
          });

          // IMPORTANT:
          // Stop watching after the first appearance.
          // The animation will NOT replay.
          observer.unobserve(entry.target);
        }

      });

    },
    {
      threshold: 0.15
    }
  );

  observer.observe(educatorsSection);

});








document.addEventListener("DOMContentLoaded", () => {

  // =======================================================
  // 1. ELEMENTS
  // =======================================================

  const carousel = document.querySelector(".universe-carousel");
  const track = document.getElementById("clubs-track");

  if (!carousel || !track) {
    console.error("MAOSS Carousel: Required elements not found.");
    return;
  }


  // =======================================================
  // 2. CLUB DATA
  // Add every new club HERE — only once.
  // =======================================================

  const clubs = [

    {
      name: "Public Speaking Club",

      image: "./assets/public-speaking-poster.avif",

      description:
        "Building confidence, communication, and leadership through the power of speech.",

      link: "public-speaking.html"
    },

    {
      name: "Student Exchange Club",

      image: "./assets/student-exchange-club.jpg",

      description:
        "Connecting students through cultural exchange, collaboration, and shared experiences.",

      link: "student-exchange.html"
    },

    {
      name: "Career Guidance Club",

      image: "./assets/career-guidance-poster.avif",

      description:
        "Exploring future pathways, discovering interests, and preparing for tomorrow's opportunities.",

      link: "career-guidance.html"
    },

    {
      name: "Matter Lab",

      image: "./assets/mattered-lab-poster.avif",

      description:
        "Helping students explore programming through hands-on activities with Sphero robots.",

      link: "mattered-lab.html"
    }

  ];


  // =======================================================
  // 3. SETTINGS
  // =======================================================

  // Movement speed in pixels per second.
  // Higher number = faster movement.

  const movementSpeed = 65;


  // =======================================================
  // 4. CREATE A SINGLE CLUB CARD
  // =======================================================

  function createClubCard(club, index) {

    const card = document.createElement("a");

    card.className = "universe-card";
    card.href = club.link;

    card.setAttribute(
      "aria-label",
      `Discover ${club.name}`
    );


    // Poster container

    const poster = document.createElement("div");

    poster.className = "universe-card-poster";


    // Poster image

    const image = document.createElement("img");

    image.src = club.image;
    image.alt = `${club.name} poster`;

    image.loading = "eager";
    image.decoding = "async";


    // Report missing image files

    image.addEventListener("error", () => {

      console.error(
        `MAOSS Carousel: Could not load poster: ${club.image}`
      );

    });


    poster.appendChild(image);


    // Card content

    const content = document.createElement("div");

    content.className = "universe-card-content";


    // Club number

    const number = document.createElement("span");

    number.className = "universe-card-number";

    number.textContent =
      `${String(index + 1).padStart(2, "0")} / CLUB`;


    // Club title

    const title = document.createElement("h3");

    title.textContent = club.name;


    // Club description

    const description = document.createElement("p");

    description.textContent = club.description;


    // Discover link

    const discover = document.createElement("span");

    discover.className = "universe-discover";

    discover.append("Discover Club ");


    const arrow = document.createElement("span");

    arrow.textContent = "↗";

    discover.appendChild(arrow);


    // Assemble content

    content.append(
      number,
      title,
      description,
      discover
    );


    // Assemble card

    card.append(
      poster,
      content
    );


    return card;

  }


  // =======================================================
  // 5. CREATE ONE COMPLETE CLUB GROUP
  // =======================================================

  function createClubGroup() {

    const group = document.createElement("div");

    group.className = "universe-group";

    group.setAttribute(
      "aria-label",
      "MAOSS student clubs"
    );


    clubs.forEach((club, index) => {

      group.appendChild(
        createClubCard(club, index)
      );

    });


    return group;

  }


  // =======================================================
  // 6. BUILD THE SEAMLESS INFINITE TRACK
  // =======================================================

  function buildCarousel() {

    if (!clubs.length || carousel.clientWidth === 0) {
      return;
    }


    // Stop the previous animation.

    track.style.animation = "none";


    // Clear previous groups.

    track.replaceChildren();


    // Create the first group.

    const firstGroup = createClubGroup();

    track.appendChild(firstGroup);


    // Repeat the club sequence until the group
    // is wide enough to cover the viewport.

    const minimumWidth =
      carousel.clientWidth + 400;


    while (firstGroup.scrollWidth < minimumWidth) {

      clubs.forEach((club, index) => {

        firstGroup.appendChild(
          createClubCard(club, index)
        );

      });

    }


    // Duplicate the complete group.

    const secondGroup = firstGroup.cloneNode(true);

    secondGroup.setAttribute("aria-hidden", "true");

    secondGroup.inert = true;

    track.appendChild(secondGroup);


    // Measure the exact width of the first group.

    const groupWidth =
      firstGroup.getBoundingClientRect().width;


    // Set the exact negative animation distance.
    // This matches the CSS variable --loop-end.

    track.style.setProperty(
      "--loop-end",
      `-${groupWidth}px`
    );


    // Calculate animation duration.

    const duration =
      groupWidth / movementSpeed;

    track.style.setProperty(
      "--scroll-duration",
      `${duration}s`
    );


    // Force the browser to register the reset.

    void track.offsetWidth;


    // Restore the animation.

    track.style.animation = "";

  }


  // =======================================================
  // 7. INITIALIZE
  // =======================================================

  buildCarousel();


  // =======================================================
  // 8. HANDLE RESIZING
  // =======================================================

  let resizeTimer;

  const resizeObserver = new ResizeObserver(() => {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {

      buildCarousel();

    }, 200);

  });

  resizeObserver.observe(carousel);


  // =======================================================
  // 9. CLEAN UP
  // =======================================================

  window.addEventListener("beforeunload", () => {

    resizeObserver.disconnect();

    clearTimeout(resizeTimer);

  });

});

