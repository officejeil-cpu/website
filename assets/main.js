(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    function setOpen(open) {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    }

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) setOpen(false);
    });
  }
})();

(function () {
  var frames = document.querySelectorAll('.video-frame');
  Array.prototype.forEach.call(frames, function (frame) {
    var video = frame.querySelector('video');
    var btn = frame.querySelector('.video-btn');
    if (!video || !btn) return;
    var txt = btn.querySelector('.video-btn-txt');
    var LABEL = { play: '재생', pause: '일시정지', replay: '다시보기' };
    var hideTimer = null;

    function setState(state) {
      clearTimeout(hideTimer);
      frame.classList.remove('is-btn-visible');
      btn.setAttribute('data-state', state);
      btn.setAttribute('aria-label', '영상 ' + LABEL[state]);
      btn.title = LABEL[state];
      if (txt) txt.textContent = LABEL[state];
      frame.classList.toggle('is-playing', state === 'pause');
      frame.classList.toggle('is-ended', state === 'replay');
    }

    function sync() {
      if (video.ended) setState('replay');
      else if (!video.paused) setState('pause');
      else setState('play');
    }

    function togglePlay() {
      if (video.ended) {
        video.currentTime = 0;
        var p = video.play();
        if (p && p.catch) p.catch(function () {});
      } else if (video.paused) {
        var q = video.play();
        if (q && q.catch) q.catch(function () {});
      } else {
        video.pause();
      }
    }

    frame.addEventListener('click', togglePlay);
    frame.addEventListener('mousemove', function () {
      if (!frame.classList.contains('is-playing')) return;
      frame.classList.add('is-btn-visible');
      clearTimeout(hideTimer);
      hideTimer = setTimeout(function () {
        frame.classList.remove('is-btn-visible');
      }, 1500);
    });
    frame.addEventListener('mouseleave', function () {
      clearTimeout(hideTimer);
      frame.classList.remove('is-btn-visible');
    });
    video.addEventListener('play', sync);
    video.addEventListener('pause', sync);
    video.addEventListener('ended', sync);
    video.addEventListener('loadedmetadata', sync);
    sync();
  });
})();
