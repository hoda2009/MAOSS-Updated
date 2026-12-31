const navToggle = document.getElementById('navToggle');
const navPanel = document.getElementById('navPanel');
const navBackdrop = document.getElementById('navBackdrop');

/*function openNav(){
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
}*/
function openNav(){
  navPanel.classList.add('is-open');
  navBackdrop.classList.add('is-open');
  navToggle.classList.add('is-open');

  navToggle.setAttribute('aria-expanded', 'true');
  navToggle.setAttribute('aria-label', 'Close menu');

  navPanel.setAttribute('aria-hidden', 'false');
  navPanel.removeAttribute('inert');

  document.body.style.overflow = 'hidden';
}



function closeNav(){
  navPanel.classList.remove('is-open');
  navBackdrop.classList.remove('is-open');
  navToggle.classList.remove('is-open');

  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open menu');

  navPanel.setAttribute('aria-hidden', 'true');
  navPanel.setAttribute('inert', '');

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
    ,
  {
    name: "Curious Minds Club",
    image: "./assets/CuriousMinds.avif",
    description:
        "Turning curiosity into discovery through hands-on experiments, logical puzzles, competitions, and creative challenges.",
    link: "curiousminds.html"
},

  ];


  // =======================================================
  // 3. SETTINGS
  // =======================================================

  const AUTO_SPEED = 65;
  const DRAG_MULTIPLIER = 1;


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

    const poster = document.createElement("div");
    poster.className = "universe-card-poster";

    const image = document.createElement("img");

    image.src = club.image;
    image.alt = `${club.name} poster`;
    image.loading = "eager";
    image.decoding = "async";
    image.draggable = false;

    image.addEventListener("error", () => {
      console.error(
        `MAOSS Carousel: Could not load poster: ${club.image}`
      );
    });

    poster.appendChild(image);

    const content = document.createElement("div");
    content.className = "universe-card-content";

    const number = document.createElement("span");
    number.className = "universe-card-number";
    number.textContent =
      `${String(index + 1).padStart(2, "0")} / CLUB`;

    const title = document.createElement("h3");
    title.textContent = club.name;

    const description = document.createElement("p");
    description.textContent = club.description;

    const discover = document.createElement("span");
    discover.className = "universe-discover";
    discover.append("Discover Club ");

    const arrow = document.createElement("span");
    arrow.textContent = "↗";

    discover.appendChild(arrow);

    content.append(
      number,
      title,
      description,
      discover
    );

    card.append(poster, content);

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
  // 6. INFINITE CAROUSEL
  // =======================================================

  let position = 0;
  let groupWidth = 0;

  function wrapPosition() {

    if (!groupWidth) return;

    position =
      -(((-position % groupWidth) + groupWidth) % groupWidth);
  }

  function render() {

    track.style.transform =
      `translate3d(${position}px, 0, 0)`;
  }

  function buildCarousel() {

    if (!clubs.length || carousel.clientWidth === 0) {
      return;
    }

    const previousWidth = groupWidth;

    const previousProgress = previousWidth
      ? Math.abs(position) / previousWidth
      : 0;

    track.replaceChildren();

    const firstGroup = createClubGroup();

    track.appendChild(firstGroup);

    const minimumWidth =
      carousel.clientWidth + 400;

    while (firstGroup.scrollWidth < minimumWidth) {

      clubs.forEach((club, index) => {
        firstGroup.appendChild(
          createClubCard(club, index)
        );
      });

    }

    const secondGroup = firstGroup.cloneNode(true);

    secondGroup.setAttribute("aria-hidden", "true");
    secondGroup.inert = true;

    track.appendChild(secondGroup);

    groupWidth =
      firstGroup.getBoundingClientRect().width;

    position = -previousProgress * groupWidth;

    wrapPosition();
    render();
  }


  // =======================================================
  // 7. INTERACTION STATES
  // =======================================================

  let isDragging = false;
  let isHovered = false;
  let isVisible = true;
  let isTouching = false;

  let activePointerId = null;

  let lastX = 0;
  let dragDistance = 0;

  let suppressClick = false;
  let clickTimer;


  function shouldPause() {

    return (
      isDragging ||
      isHovered ||
      isTouching ||
      !isVisible
    );
  }


  // =======================================================
  // 8. AUTOMATIC MOVEMENT
  // =======================================================

  let lastTime = 0;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  function animate(timestamp) {

    if (!lastTime) {
      lastTime = timestamp;
    }

    const deltaTime = Math.min(
      (timestamp - lastTime) / 1000,
      0.05
    );

    lastTime = timestamp;

    if (!shouldPause() && !reducedMotion.matches) {

      position -= AUTO_SPEED * deltaTime;

      wrapPosition();
      render();
    }

    requestAnimationFrame(animate);
  }


  // =======================================================
  // 9. MOUSE HOVER
  // =======================================================

  carousel.addEventListener("mouseenter", () => {
    isHovered = true;
  });

  carousel.addEventListener("mouseleave", () => {
    isHovered = false;
  });


  // =======================================================
  // 10. MOUSE + TOUCH DRAGGING
  // =======================================================

  carousel.addEventListener("pointerdown", (event) => {

    if (
      event.pointerType === "mouse" &&
      event.button !== 0
    ) {
      return;
    }

    isDragging = true;
    activePointerId = event.pointerId;

    lastX = event.clientX;
    dragDistance = 0;

    if (event.pointerType === "touch") {
      isTouching = true;
    }

    carousel.classList.add("is-dragging");

    carousel.setPointerCapture(event.pointerId);
  });


  carousel.addEventListener("pointermove", (event) => {

    if (
      !isDragging ||
      event.pointerId !== activePointerId
    ) {
      return;
    }

    const deltaX = event.clientX - lastX;

    dragDistance += Math.abs(deltaX);

    position += deltaX * DRAG_MULTIPLIER;

    lastX = event.clientX;

    wrapPosition();
    render();
  });


  function endDragging(event) {

    if (!isDragging) return;

    if (
      event &&
      event.pointerId !== activePointerId
    ) {
      return;
    }

    isDragging = false;
    isTouching = false;
    activePointerId = null;

    carousel.classList.remove("is-dragging");

    if (dragDistance > 6) {

      suppressClick = true;

      clearTimeout(clickTimer);

      clickTimer = setTimeout(() => {
        suppressClick = false;
      }, 250);

    }
  }


  carousel.addEventListener("pointerup", endDragging);
  carousel.addEventListener("pointercancel", endDragging);
  carousel.addEventListener("lostpointercapture", endDragging);


  // Prevent accidental navigation after dragging.

  track.addEventListener("click", (event) => {

    if (suppressClick) {

      event.preventDefault();
      event.stopPropagation();

      suppressClick = false;
    }

  }, true);


  // =======================================================
  // 11. TRACKPAD + SHIFT + MOUSE WHEEL
  // =======================================================

  carousel.addEventListener("wheel", (event) => {

    let delta = 0;

    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
      delta = event.deltaX;
    } else if (event.shiftKey) {
      delta = event.deltaY;
    }

    if (!delta) return;

    event.preventDefault();

    position -= delta * 1.5;

    wrapPosition();
    render();

  }, { passive: false });


  // =======================================================
  // 12. PAUSE WHEN OUTSIDE THE VIEWPORT
  // =======================================================

  const visibilityObserver = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {
        isVisible = entry.isIntersecting;
      });

    },
    {
      threshold: 0.1
    }
  );

  visibilityObserver.observe(carousel);


  // =======================================================
  // 13. INITIALIZE
  // =======================================================

  buildCarousel();

  requestAnimationFrame(animate);


  // =======================================================
  // 14. HANDLE RESIZING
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
  // 15. CLEAN UP
  // =======================================================

  window.addEventListener("beforeunload", () => {

    resizeObserver.disconnect();
    visibilityObserver.disconnect();

    clearTimeout(resizeTimer);
    clearTimeout(clickTimer);

  });

});




/* =========================================
   LAZY LOAD INSTAGRAM EMBED
========================================= */

const instagramSection = document.getElementById("steamInstagram");

if (instagramSection) {

    let instagramLoaded = false;

    function loadInstagram() {

        if (instagramLoaded) return;

        instagramLoaded = true;

        const script = document.createElement("script");

        script.src = "https://www.instagram.com/embed.js";
        script.async = true;

        script.onload = () => {

            if (window.instgrm && window.instgrm.Embeds) {
                window.instgrm.Embeds.process();
            }

        };

        document.body.appendChild(script);

    }

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries) => {

            if (entries[0].isIntersecting) {

                loadInstagram();
                observer.disconnect();

            }

        }, {
            rootMargin: "500px 0px"
        });

        observer.observe(instagramSection);

    } else {

        loadInstagram();

    }

}
