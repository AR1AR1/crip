/* CRIP's brand sequence. The homepage remains independently navigable. */
(() => {
  'use strict';
  const KEY = 'crip-brand-intro-v2';
  const TAGLINE = 'Driven by Opportunities.';
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)');
  let active = null;
  let played = false;
  try { played = sessionStorage.getItem(KEY) === 'played'; } catch {}
  function remember() {
    played = true;
    try { sessionStorage.setItem(KEY, 'played'); } catch {}
  }
  const isHome = () => !location.hash || location.hash === '#/' || location.hash === '#';
  function play(force = false) {
    if (active || !isHome() || (!force && played)) return;
    remember();
    if (REDUCED.matches && !force) return;
    const app = document.getElementById('app');
    const intro = document.createElement('div');
    intro.className = 'crip-intro';
    intro.setAttribute('role','dialog');
    intro.setAttribute('aria-modal','true');
    intro.setAttribute('aria-label','CRIP brand introduction');
    intro.innerHTML = '<div class="intro-door intro-door-left"></div><div class="intro-door intro-door-right"></div><div class="intro-stage" aria-hidden="true"><div class="intro-expanded">' +
      ['CAR','RENTAL','INVESTMENT','PLATFORM'].map(word => '<span class="intro-word"><span class="intro-initial">'+word[0]+'</span><span class="intro-tail">'+word.slice(1)+'</span></span>').join('') +
      '</div><div class="intro-final"><div class="intro-brand-row"><span class="brand-mark intro-mark">C</span><div class="intro-letters"><span>C</span><span>R</span><span>I</span><span>P</span></div></div><div class="intro-tagline"></div></div></div><button type="button" class="intro-skip">Skip intro</button>';
    document.body.appendChild(intro);
    const priorFocus = document.activeElement;
    const oldOverflow = document.body.style.overflow;
    const timers = new Set();
    const animations = new Set();
    let finished = false;
    let opening = false;
    let taglineIndex = 0;
    const schedule = (fn, delay) => {
      const timer = setTimeout(() => { timers.delete(timer); if (!finished) fn(); },delay);
      timers.add(timer);
    };
    const clean = () => {
      if (finished) return;
      finished = true;
      for (const timer of timers) clearTimeout(timer);
      for (const animation of animations) animation.cancel();
      timers.clear(); animations.clear();
      intro.remove(); document.body.style.overflow = oldOverflow; app.inert = false;
      window.removeEventListener('keydown', keydown);
      active = null;
      if (priorFocus instanceof HTMLElement && priorFocus !== document.body && priorFocus.isConnected) priorFocus.focus({preventScroll:true});
    };
    const open = () => {
      if (opening || finished) return;
      opening = true;
      for (const timer of timers) clearTimeout(timer);
      timers.clear();
      intro.classList.add('intro-opening');
      schedule(clean, REDUCED.matches ? 0 : 850);
    };
    const keydown = event => { if (event.key === 'Escape') { event.preventDefault(); open(); } };
    active = {close:clean};
    app.inert = true;
    document.body.style.overflow = 'hidden';
    window.scrollTo({top:0,behavior:'instant'});
    window.addEventListener('keydown',keydown);
    intro.querySelector('.intro-skip').addEventListener('click',open);
    intro.querySelector('.intro-skip').focus({preventScroll:true});
    const expanded = intro.querySelector('.intro-expanded');
    const initials = [...intro.querySelectorAll('.intro-initial')];
    const targets = [...intro.querySelectorAll('.intro-letters > span')];
    const tagline = intro.querySelector('.intro-tagline');
    const type = () => {
      taglineIndex++;
      tagline.textContent = TAGLINE.slice(0,taglineIndex);
      if (taglineIndex < TAGLINE.length) schedule(type,48);
      else { intro.classList.add('intro-tagline-done'); schedule(open,480); }
    };
    if (REDUCED.matches) {
      intro.classList.add('intro-assembled','intro-icon-on','intro-tagline-on','intro-tagline-done');
      tagline.textContent = TAGLINE;
      schedule(open,1200);
      return;
    }
    // A moment of black, then all four words slam down together.
    schedule(() => intro.classList.add('intro-slam'),170);
    schedule(() => intro.classList.add('intro-dissolve'),1250);
    schedule(() => {
      // Measure the landing position of each letter so the initials themselves converge.
      initials.forEach((letter,i) => {
        const from = letter.getBoundingClientRect();
        const to = targets[i].getBoundingClientRect();
        const scale = to.height/from.height;
        const animation = letter.animate([
          {transform:'translate(0px, 0px) scale(1)',color:'#e5bd76'},
          {transform:'translate('+(to.left-from.left)+'px, '+(to.top-from.top)+'px) scale('+scale+')',color:'#f5d99a'}
        ], {duration:760,easing:'cubic-bezier(.26,.76,.25,1)',fill:'forwards'});
        animations.add(animation);
      });
      intro.classList.add('intro-converging');
    },1670);
    schedule(() => {
      intro.classList.add('intro-assembled');
      expanded.style.visibility = 'hidden';
      for (const animation of animations) animation.cancel();
      animations.clear();
    },2440);
    schedule(() => intro.classList.add('intro-icon-on'),2720);
    schedule(() => { intro.classList.add('intro-tagline-on'); type(); },3140);
  }
  window.playCripIntro = play;
  window.addEventListener('hashchange', () => {
    if (!isHome() && active) active.close();
    else if (isHome()) play();
  });
  play();
})();
