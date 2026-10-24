(function () {
  'use strict';

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var hoverAvailable = window.matchMedia('(hover: hover) and (pointer: fine)');
  var previews = [];

  document.querySelectorAll('[data-publication-media]').forEach(function (element) {
    var video = element.querySelector('video');
    var pipeline = element.querySelector('.publication-media-pipeline');
    var state = { element: element, video: video, visible: false, hovered: false, focused: false, failed: false };
    previews.push(state);

    state.update = function () {
      var showPipeline = state.hovered || state.focused;
      var play = state.visible && !showPipeline && !state.failed && !document.hidden && !reducedMotion.matches;
      if (state.visible && pipeline) pipeline.loading = 'eager';
      var pipelineReady = !pipeline || (pipeline.complete && pipeline.naturalWidth > 0);
      element.classList.toggle('is-showing-pipeline', showPipeline && pipelineReady);
      element.classList.toggle('is-playing', play);
      if (play) element.classList.add('is-ready');
      if (!video) return;
      if (!play) {
        video.pause();
        if (reducedMotion.matches) video.hidden = true;
        return;
      }
      if (!video.getAttribute('src')) {
        video.muted = true;
        video.src = video.dataset.src;
      }
      var promise = video.play();
      if (promise) promise.catch(function (error) {
        // Leaving the viewport while loading can interrupt play normally.
        if (error.name === 'AbortError' || !element.classList.contains('is-playing')) return;
        element.classList.remove('is-playing');
      });
    };

    if (pipeline) pipeline.addEventListener('load', state.update);

    if (video) {
      video.addEventListener('playing', function () {
        if (!element.classList.contains('is-playing')) { video.pause(); return; }
        video.hidden = false;
      });
      video.addEventListener('error', function () {
        state.failed = true;
        video.hidden = true;
        state.update();
      });
    }

    element.addEventListener('pointerenter', function (event) {
      if (event.pointerType === 'touch' || !hoverAvailable.matches) return;
      state.hovered = true;
      state.update();
    });
    element.addEventListener('pointerleave', function () {
      state.hovered = false;
      state.update();
    });
    var link = element.querySelector('a');
    link.addEventListener('focus', function () {
      state.focused = link.matches(':focus-visible');
      state.update();
    });
    link.addEventListener('blur', function () {
      state.focused = false;
      state.update();
    });

    element.previewState = state;
    state.update();
  });

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var state = entry.target.previewState;
        state.visible = entry.isIntersecting;
        state.update();
      });
    }, { threshold: 0.1 });
    previews.forEach(function (state) { observer.observe(state.element); });
  } else {
    previews.forEach(function (state) { state.visible = true; state.update(); });
  }

  function updateAll() { previews.forEach(function (state) { state.update(); }); }
  document.addEventListener('visibilitychange', updateAll);
  if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', updateAll);
  else reducedMotion.addListener(updateAll);
}());
