const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');

document.documentElement.classList.add('js');
menu.hidden = false;

function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
}

menu.addEventListener('click', () => {
  const isExpanded = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!isExpanded));
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});

const filters = document.querySelector('.filters');

if (filters) {
  const filterButtons = filters.querySelectorAll('button');
  const rows = document.querySelectorAll('#schedule tbody tr');
  const scheduleStatus = document.querySelector('#schedule-status');

  filters.hidden = false;

  filters.addEventListener('click', (event) => {
    const selected = event.target.closest('button[data-filter]');
    if (!selected) return;

    for (const button of filterButtons) {
      button.setAttribute('aria-pressed', String(button === selected));
    }

    let visibleCount = 0;
    for (const row of rows) {
      row.hidden = selected.dataset.filter !== 'all' && row.dataset.class !== selected.dataset.filter;
      if (!row.hidden) visibleCount += 1;
    }

    scheduleStatus.textContent = visibleCount === 1
      ? 'Showing 1 session.'
      : `Showing ${visibleCount} sessions.`;
  });
}

const backgroundMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

for (const background of document.querySelectorAll('[data-motion-background]')) {
  const video = background.querySelector('.motion-video');
  let inView = false;

  function updateVideo() {
    if (!inView || backgroundMotion.matches) {
      video.pause();
      return;
    }

    if (!video.hasAttribute('src')) video.src = video.dataset.src;
    video.play().catch(() => {
      // The still image remains visible if the browser blocks autoplay.
    });
  }

  video.addEventListener('playing', () => video.classList.add('has-played'));
  backgroundMotion.addEventListener('change', () => {
    if (backgroundMotion.matches) video.classList.remove('has-played');
    updateVideo();
  });

  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    updateVideo();
  });
  observer.observe(background);
}

const trialForm = document.querySelector('#trial-form');

if (trialForm) {
  trialForm.hidden = false;
  const program = trialForm.elements.program;
  const name = trialForm.elements.name;

  function selectTrialProgram() {
    const anchor = location.hash.slice(1);
    if (!anchor.startsWith('trial-')) return;
    const requested = anchor.slice('trial-'.length);
    if ([...program.options].some((option) => option.value === requested)) {
      program.value = requested;
    }
  }

  window.addEventListener('hashchange', selectTrialProgram);
  selectTrialProgram();

  name.addEventListener('input', () => name.setCustomValidity(''));

  trialForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const visitor = name.value.trim();
    if (!visitor) {
      name.setCustomValidity('Please enter your name.');
      name.reportValidity();
      return;
    }

    const interest = program.value ? ` for ${program.selectedOptions[0].textContent}` : '';
    const note = trialForm.elements.note.value.trim();
    const message = `Hi Andrew, I'm ${visitor} and I'd like to book a free trial${interest}.`;
    location.href = `https://wa.me/27813020360?text=${encodeURIComponent(note ? message + '\n\n' + note : message)}`;
  });
}

const gallery = document.querySelector('.gym-gallery');

if (gallery) {
  const track = gallery.querySelector('.gallery-track');
  const firstSlide = track.firstElementChild.cloneNode(true);
  firstSlide.setAttribute('aria-hidden', 'true');
  firstSlide.querySelector('img').alt = '';
  track.append(firstSlide);

  const observer = new IntersectionObserver(([entry]) => {
    gallery.classList.toggle('is-visible', entry.isIntersecting);
  });
  observer.observe(gallery);
}

if ('IntersectionObserver' in window) {
  const revealTargets = document.querySelectorAll(
    '.programs > .frame, .timetable > .frame, .coach-content, .gym > .frame, .contact > .frame, .program-info, .program-visit'
  );
  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      entry.target.classList.add('has-scroll-reveal');
    }
  });

  for (const target of revealTargets) {
    if (target.closest('[hidden]') || target.getBoundingClientRect().top >= window.innerHeight) {
      revealObserver.observe(target);
    }
  }
}

const artworkTriggers = document.querySelectorAll('[data-artwork-trigger]');
if (artworkTriggers.length) {
  const artworkMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  for (const trigger of artworkTriggers) {
    const video = trigger.querySelector('video');

    function playArtwork() {
      if (artworkMotion.matches || !video.paused) return;
      if (!video.hasAttribute('src')) video.src = video.dataset.src;
      video.currentTime = 0;
      video.play().catch(() => {
        // Keep the original artwork visible if playback is unavailable.
      });
    }

    function showStill() {
      video.classList.remove('is-playing');
    }

    trigger.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') playArtwork();
    });
    trigger.addEventListener('click', playArtwork);
    video.addEventListener('playing', () => video.classList.add('is-playing'));
    video.addEventListener('pause', showStill);
    video.addEventListener('ended', showStill);

    artworkMotion.addEventListener('change', () => {
      if (artworkMotion.matches) video.pause();
    });

    if ('IntersectionObserver' in window) {
      const playOnView = trigger.hasAttribute('data-play-on-view');
      let wasInView = false;
      const viewThreshold = 0.35;
      const observer = new IntersectionObserver(([entry]) => {
        const inView = entry.isIntersecting && entry.intersectionRatio >= viewThreshold;
        if (!entry.isIntersecting) video.pause();
        if (playOnView && inView && !wasInView) playArtwork();
        wasInView = inView;
      }, { threshold: playOnView ? [0, viewThreshold] : 0 });
      observer.observe(trigger);
    }
  }
}
