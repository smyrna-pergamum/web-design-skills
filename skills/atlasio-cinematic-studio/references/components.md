# Atlasio cinematic studio — components

Copy-ready code for the Atlasio cinematic one-page skill. The reference implementation lives in
`example/index.html`; this file documents each component and the decisions behind it.

## Design tokens

```css
:root{
  --bg:#09090B; --surface:#202024; --steel:#777777; --ivory:#F4F3EF; --accent:#C3FF38;
  --line:rgba(244,243,239,.14);
  --font-display:'Space Grotesk','Sora',sans-serif;
  --font-accent:'Sora',serif;
  --font-body:'Inter','Manrope',sans-serif;
}
```

## Intro

```html
<div class="intro" id="intro" aria-hidden="true"><div class="intro-mark">atlasio<span>.</span></div></div>
```

```css
.intro{position:fixed;inset:0;z-index:300;background:var(--bg);display:grid;place-items:center;opacity:1;transition:opacity 1.2s ease}
.intro.done{opacity:0;visibility:hidden}
```

```js
const introEl = document.getElementById('intro');
if (reduced) introEl.style.display = 'none';
else window.addEventListener('load', () => setTimeout(() => introEl.classList.add('done'), 2200));
```

## Hero scenes

```html
<section class="hero" id="home">
  <div class="scene active"><video muted playsinline loop preload="none" fetchpriority="high" data-src="…"></video></div>
  <div class="scene"><video muted playsinline loop preload="none" data-src="…"></video></div>
  …
  <div class="shade"></div>
</section>
```

```css
.scene{position:absolute;inset:0;overflow:hidden;background:#0b0d0c;opacity:0;transition:opacity 1.8s ease}
.scene.active{opacity:1}
.scene video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
```

```js
const scenes = [
  { src:'https://cdn.pixabay.com/video/2026/10/19/383541_large.mp4', chapter:'01 / A new perspective', title:'Golden Horizon' },
  { src:'https://cdn.pixabay.com/video/2026/11/02/386675_large.mp4', chapter:'02 / Into the unknown', title:'Into the Unknown' },
  { src:'https://videos.pexels.com/video-files/30291439/12986197_2560_1440_30fps.mp4', chapter:'03 / The human perspective', title:'Between Worlds' },
  { src:'https://cdn.pixabay.com/video/2026/08/04/368458_large.mp4', chapter:'04 / Beyond the night', title:'Beyond the Night' },
  { src:'https://cdn.pixabay.com/video/2023/02/25/152174-802335605_large.mp4', chapter:'05 / A new beginning', title:'A New Beginning' }
];
const sceneEls = Array.from(document.querySelectorAll('.scene'));
const steps = Array.from(document.querySelectorAll('.steps button'));
let index = 0, paused = reduced, timer = null;

function playVideo(v){ if(!v || paused) return; return v.play().catch(()=>{}); }
function pauseVideo(v){ if(!v) return; v.pause(); }

function showScene(i){
  index = i;
  sceneEls.forEach((s, j) => {
    const v = s.querySelector('video');
    s.classList.toggle('active', i === j);
    if (steps[j]) steps[j].setAttribute('aria-current', i === j ? 'true' : 'false');
    if (i === j) { if (!v.getAttribute('src')) v.src = scenes[j].src; playVideo(v); }
    else pauseVideo(v);
  });
}
function schedule(){ clearInterval(timer); if (!paused && !reduced) timer = setInterval(() => showScene((index + 1) % scenes.length), 9000); }
```

## Hero headline and controls

```html
<h1><span class="line">Beyond</span><span class="line"><em>boundaries.</em></span></h1>
```

```css
.hero h1{font-family:var(--font-display);font-size:clamp(60px,10.5vw,150px);font-weight:500;letter-spacing:-.08em;line-height:.92;margin:22px 0 28px}
.hero h1 .line{display:block}
.hero h1 em{font-family:var(--font-accent);font-style:italic;font-weight:500;font-size:1.04em;color:var(--accent);letter-spacing:-.03em;text-shadow:0 0 44px rgba(195,255,56,.35)}
```

Motion control:

```js
const motionBtn = document.getElementById('motion-btn');
motionBtn.addEventListener('click', () => {
  paused = !paused;
  if (!paused) { showScene(index); schedule(); }
  else { sceneEls.forEach(s => pauseVideo(s.querySelector('video'))); clearInterval(timer); }
});
```

## Sound and soundtrack

Compact controls sit at the right edge of the hero. Previous/next cycle through the playlist, preserving the sound toggle. A finished track advances automatically; sound starts only after the visitor enables it.

```html
<audio id="audio" preload="none"></audio>
<div class="sound-group" role="group" aria-label="Soundtrack controls">
          <div class="track-info" aria-live="polite" aria-atomic="true">
            <span class="track-count" id="track-count">01 / 05</span>
            <span id="track-name">Cinematic</span>
          </div>
          <button class="sound-icon" id="track-prev" type="button" aria-label="Previous soundtrack" title="Previous soundtrack"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5v14M18 5l-9 7 9 7z"/></svg></button>
          <button class="sound-icon" id="sound-btn" type="button" aria-label="Enable sound" aria-pressed="false" title="Enable sound"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"/><path class="sound-waves" d="M15 8a6 6 0 010 8m3-11a10 10 0 010 14"/><path class="sound-slash" d="M16 9l5 6m0-6l-5 6"/></svg></button>
          <button class="sound-icon" id="track-next" type="button" aria-label="Next soundtrack" title="Next soundtrack"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 5v14M6 5l9 7-9 7z"/></svg></button>
        </div>
```

```js
const audio = document.getElementById('audio');
const soundBtn = document.getElementById('sound-btn');
const trackName = document.getElementById('track-name');
const trackCount = document.getElementById('track-count');
const tracks = {
  cinematic: { label: 'Cinematic', src: 'https://cdn.pixabay.com/download/audio/2026/10/07/audio_e3e6a92296.mp3?filename=nastelbom-cinematic-cinematic-background-617074.mp3', page: 'https://pixabay.com/music/adventure-cinematic-cinematic-background-617074/' },
  istanbul: { label: 'Istanbul', src: 'https://cdn.pixabay.com/download/audio/2026/09/28/audio_248c1261b4.mp3?filename=lnplusmusic-turkish-turkey-istanbul-611931.mp3', page: 'https://pixabay.com/music/world-turkish-turkey-istanbul-611931/' },
  horror: { label: 'Horror Suspense', src: 'https://cdn.pixabay.com/download/audio/2026/11/11/audio_25bc979952.mp3?filename=sub_clair-horror-suspense-635210.mp3', page: 'https://pixabay.com/music/horror-scene-horror-suspense-635210/' },
  atmospheric: { label: 'Atmospheric Tension', src: 'https://cdn.pixabay.com/download/audio/2026/06/27/audio_bc1dd459a7.mp3?filename=sigmaeffect-atmospheric-tension-amp-giant-braam-drop-558464.mp3', page: 'https://pixabay.com/music/eylem-atmospheric-tension-amp-giant-braam-drop-558464/' },
  dark: { label: 'Dark Cinematic', src: 'https://cdn.pixabay.com/download/audio/2026/01/11/audio_abc0564db6.mp3?filename=sigmaeffect-dark-cinematic-atmospheric-trailer-464379.mp3', page: 'https://pixabay.com/music/elektronik-dark-cinematic-atmospheric-trailer-464379/' }
};
const trackKeys = Object.keys(tracks);
let trackIndex = 0;
let soundOn = false;
let playRequest = 0;

function updateSoundControls(){
  const track = tracks[trackKeys[trackIndex]];
  trackName.textContent = track.label;
  trackCount.textContent = String(trackIndex + 1).padStart(2, '0') + ' / ' + String(trackKeys.length).padStart(2, '0');
  soundBtn.setAttribute('aria-pressed', String(soundOn));
  soundBtn.setAttribute('aria-label', soundOn ? 'Mute sound' : 'Enable sound');
  soundBtn.title = soundOn ? 'Mute sound' : 'Enable sound';
}
function startTrack(){
  const request = ++playRequest;
  const track = tracks[trackKeys[trackIndex]];
  if (audio.getAttribute('src') !== track.src) { audio.src = track.src; }
  audio.volume = 0.35;
  soundOn = true;
  updateSoundControls();
  return audio.play().catch(() => {
    if (request === playRequest) { soundOn = false; updateSoundControls(); }
  });
}
function changeTrack(direction){
  ++playRequest;
  audio.pause();
  trackIndex = (trackIndex + direction + trackKeys.length) % trackKeys.length;
  audio.src = tracks[trackKeys[trackIndex]].src;
  updateSoundControls();
  if (soundOn) { startTrack(); }
}
soundBtn.addEventListener('click', () => {
  if (soundOn) { ++playRequest; audio.pause(); soundOn = false; updateSoundControls(); }
  else { startTrack(); }
});
document.getElementById('track-prev').addEventListener('click', () => changeTrack(-1));
document.getElementById('track-next').addEventListener('click', () => changeTrack(1));
audio.addEventListener('ended', () => { if (soundOn) { changeTrack(1); } });
updateSoundControls();
```

## Film gallery + modal

```js
function buildFilm(f){
  const b = document.createElement('button'); b.className = 'film'; b.type = 'button';
  const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.loop = true; v.preload = 'none'; v.dataset.src = f.src;
  const info = document.createElement('span'); info.className = 'info';
  const t = document.createElement('span'); t.innerHTML = '<small>' + f.chapter + '</small><strong>' + f.title + '</strong>';
  const play = document.createElement('span'); play.className = 'play'; play.innerHTML = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
  info.appendChild(t); info.appendChild(play);
  b.appendChild(v); b.appendChild(info);
  b.addEventListener('click', () => openFilm(f));
  b.addEventListener('mouseenter', () => { const vv = b.querySelector('video'); if (!vv.src) vv.src = f.src; vv.play().catch(()=>{}); });
  b.addEventListener('mouseleave', () => { b.querySelector('video').pause(); });
  return b;
}
```

## Section reveal

```js
const revealIO = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealIO.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => revealIO.observe(el));
```

## Media pipeline (ffmpeg)

```bash
ffmpeg -i in.mp4 -an -vf "scale=1600:-2" -c:v libx264 -crf 28 -preset slow -movflags +faststart out.mp4
ffmpeg -ss 1 -i out.mp4 -frames:v 1 -q:v 4 out.jpg
```

## Finish checklist pointers

See `SKILL.md` §7.
