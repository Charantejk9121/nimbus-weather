/* ============================================================
   NIMBUS — app.js
   Starfield · Custom Cursor · Weather API · Scroll Reveals
   ============================================================ */

// ── Custom Cursor ──────────────────────────────────────────
const cursor = document.createElement('div');
cursor.className = 'cursor';
const cursorRing = document.createElement('div');
cursorRing.className = 'cursor-ring';
document.body.appendChild(cursor);
document.body.appendChild(cursorRing);

let mx = -100, my = -100, rx = -100, ry = -100;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
document.addEventListener('mouseleave', () => { cursor.style.opacity = '0'; cursorRing.style.opacity = '0'; });
document.addEventListener('mouseenter', () => { cursor.style.opacity = '1'; cursorRing.style.opacity = '1'; });

function animateCursor() {
  cursor.style.left = mx - 5 + 'px';
  cursor.style.top  = my - 5 + 'px';
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  cursorRing.style.left = rx - 18 + 'px';
  cursorRing.style.top  = ry - 18 + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button, input').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorRing.style.width = '60px';
    cursorRing.style.height = '60px';
    cursorRing.style.borderColor = 'rgba(56,189,248,0.6)';
  });
  el.addEventListener('mouseleave', () => {
    cursorRing.style.width = '36px';
    cursorRing.style.height = '36px';
    cursorRing.style.borderColor = 'rgba(56,189,248,0.4)';
  });
});

// ── Starfield Canvas ───────────────────────────────────────
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');
let stars = [];
let shootingStars = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

for (let i = 0; i < 180; i++) {
  stars.push({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.2 + 0.2,
    o: Math.random() * 0.6 + 0.1,
    speed: Math.random() * 0.3 + 0.05,
    flicker: Math.random() * Math.PI * 2
  });
}

function addShootingStar() {
  if (Math.random() > 0.03) return;
  shootingStars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height * 0.5,
    len: Math.random() * 120 + 60,
    speed: Math.random() * 8 + 5,
    angle: Math.PI / 5,
    life: 1,
    decay: Math.random() * 0.02 + 0.015
  });
}

function drawStars(t) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Stars
  stars.forEach(s => {
    s.flicker += 0.01;
    const alpha = s.o * (0.7 + 0.3 * Math.sin(s.flicker));
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(220,240,255,${alpha})`;
    ctx.fill();
  });

  // Shooting stars
  addShootingStar();
  shootingStars = shootingStars.filter(s => s.life > 0);
  shootingStars.forEach(s => {
    const grad = ctx.createLinearGradient(s.x, s.y, s.x - Math.cos(s.angle) * s.len, s.y - Math.sin(s.angle) * s.len);
    grad.addColorStop(0, `rgba(56,189,248,${s.life * 0.9})`);
    grad.addColorStop(1, 'rgba(56,189,248,0)');
    ctx.beginPath();
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.5;
    ctx.moveTo(s.x, s.y);
    ctx.lineTo(s.x - Math.cos(s.angle) * s.len, s.y - Math.sin(s.angle) * s.len);
    ctx.stroke();
    s.x += Math.cos(s.angle) * s.speed;
    s.y += Math.sin(s.angle) * s.speed;
    s.life -= s.decay;
  });

  requestAnimationFrame(drawStars);
}
drawStars();

// ── Navbar scroll ──────────────────────────────────────────
window.addEventListener('scroll', () => {
  document.querySelector('nav').classList.toggle('scrolled', window.scrollY > 60);
});

// ── Scroll Reveal ──────────────────────────────────────────
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.15 });
reveals.forEach(el => observer.observe(el));

// ── Scroll helpers ─────────────────────────────────────────
function scrollToWeather() {
  document.getElementById('weather').scrollIntoView({ behavior: 'smooth' });
}

// ── Weather Data ───────────────────────────────────────────
const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WX_URL  = 'https://api.open-meteo.com/v1/forecast';

const WX_CODES = {
  0: ['☀️','Clear Sky'],
  1: ['🌤','Mainly Clear'], 2: ['⛅','Partly Cloudy'], 3: ['☁️','Overcast'],
  45:['🌫','Fog'], 48:['🌫','Icy Fog'],
  51:['🌦','Light Drizzle'], 53:['🌦','Drizzle'], 55:['🌧','Heavy Drizzle'],
  61:['🌧','Slight Rain'], 63:['🌧','Rain'], 65:['🌧','Heavy Rain'],
  71:['🌨','Light Snow'], 73:['🌨','Snow'], 75:['❄️','Heavy Snow'],
  80:['🌦','Rain Showers'], 81:['🌧','Showers'], 82:['⛈','Violent Showers'],
  95:['⛈','Thunderstorm'], 96:['⛈','Thunder + Hail'], 99:['⛈','Heavy Thunder'],
};

function wxInfo(code) { return WX_CODES[code] || ['🌡','Unknown']; }

let isCelsius = true;
let lastWeather = null;

function toF(c) { return (c * 9/5 + 32).toFixed(1); }
function fmtT(c) { return isCelsius ? `${Math.round(c)}°C` : `${Math.round(toF(c))}°F`; }
function fmtTbare(c) { return isCelsius ? `${Math.round(c)}` : `${Math.round(toF(c))}`; }

function dayName(dateStr) {
  const d = new Date(dateStr);
  const today = new Date();
  if (d.toDateString() === today.toDateString()) return 'Today';
  return d.toLocaleDateString('en-US', { weekday: 'short' });
}

// ── State management ───────────────────────────────────────
function showState(state) {
  ['weatherResult','weatherPlaceholder','weatherLoading','weatherError'].forEach(id => {
    document.getElementById(id).classList.add('hidden');
  });
  document.getElementById(state).classList.remove('hidden');
}

// ── Render ─────────────────────────────────────────────────
function renderWeather(data, name, country) {
  const c = data.current;
  const d = data.daily;
  const [icon, desc] = wxInfo(c.weather_code);
  const now = new Date();

  // Globe update
  document.getElementById('heroTemp').textContent = fmtTbare(c.temperature_2m) + '°';
  document.getElementById('heroDesc').textContent = desc.toLowerCase();

  // Main card
  document.getElementById('wCity').textContent    = name;
  document.getElementById('wCountry').textContent = country;
  document.getElementById('wTime').textContent    = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) + ' local';
  document.getElementById('wIcon').textContent    = icon;
  document.getElementById('wTemp').textContent    = fmtTbare(c.temperature_2m);
  document.getElementById('wDesc').textContent    = `${desc} · Feels like ${fmtT(c.apparent_temperature)}`;
  document.getElementById('wHum').textContent     = c.relative_humidity_2m + '%';
  document.getElementById('wWind').textContent    = c.wind_speed_10m + ' km/h';
  document.getElementById('wFeels').textContent   = fmtT(c.apparent_temperature);
  document.getElementById('wVis').textContent     = (data.daily.uv_index_max ? data.daily.uv_index_max[0] : '—');

  // Forecast
  const fScroll = document.getElementById('forecastScroll');
  fScroll.innerHTML = d.time.map((t, i) => {
    const [fi] = wxInfo(d.weather_code[i]);
    return `<div class="f-card glass">
      <div class="f-day">${dayName(t)}</div>
      <span class="f-icon">${fi}</span>
      <div class="f-hi">${fmtTbare(d.temperature_2m_max[i])}°</div>
      <div class="f-lo">${fmtTbare(d.temperature_2m_min[i])}°</div>
    </div>`;
  }).join('');

  // Highlights
  const hum = c.relative_humidity_2m;
  const wind = c.wind_speed_10m;
  const uvMax = d.uv_index_max ? d.uv_index_max[0] : 0;
  const prec = d.precipitation_sum ? d.precipitation_sum[0] : 0;

  document.getElementById('highlights').innerHTML = `
    <div class="hl-item">
      <div class="hl-label">Humidity</div>
      <div class="hl-val">${hum}%</div>
      <div class="hl-bar"><div class="hl-bar-fill" style="width:${hum}%"></div></div>
    </div>
    <div class="hl-item">
      <div class="hl-label">Wind Speed</div>
      <div class="hl-val">${wind} km/h</div>
      <div class="hl-bar"><div class="hl-bar-fill" style="width:${Math.min(wind,80)/80*100}%"></div></div>
    </div>
    <div class="hl-item">
      <div class="hl-label">UV Index</div>
      <div class="hl-val">${uvMax}</div>
      <div class="hl-bar"><div class="hl-bar-fill" style="width:${Math.min(uvMax,11)/11*100}%"></div></div>
    </div>
    <div class="hl-item">
      <div class="hl-label">Precipitation</div>
      <div class="hl-val">${prec} mm</div>
      <div class="hl-bar"><div class="hl-bar-fill" style="width:${Math.min(prec,30)/30*100}%"></div></div>
    </div>
  `;

  showState('weatherResult');
}

// ── Fetch weather ──────────────────────────────────────────
async function fetchWeather(city) {
  showState('weatherLoading');
  try {
    const geoRes = await fetch(`${GEO_URL}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
    const geoData = await geoRes.json();
    if (!geoData.results?.length) { showState('weatherError'); return; }
    const loc = geoData.results[0];
    const { latitude, longitude, name, country } = loc;

    const params = new URLSearchParams({
      latitude, longitude,
      current: 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,apparent_temperature',
      daily: 'temperature_2m_max,temperature_2m_min,weather_code,uv_index_max,precipitation_sum',
      timezone: 'auto',
      forecast_days: 7
    });
    const wRes = await fetch(`${WX_URL}?${params}`);
    const wData = await wRes.json();
    lastWeather = { wData, name, country };
    renderWeather(wData, name, country);
  } catch (e) {
    showState('weatherError');
  }
}

// ── Geolocation ────────────────────────────────────────────
async function useMyLocation() {
  if (!navigator.geolocation) return;
  showState('weatherLoading');
  navigator.geolocation.getCurrentPosition(async pos => {
    try {
      const { latitude, longitude } = pos.coords;
      const revRes = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
      const revData = await revRes.json();
      const city = revData.address?.city || revData.address?.town || revData.address?.village || 'Unknown';
      fetchWeather(city);
    } catch { showState('weatherError'); }
  }, () => { showState('weatherError'); });
}

// ── Unit toggle ────────────────────────────────────────────
document.getElementById('btnC').addEventListener('click', () => {
  isCelsius = true;
  document.getElementById('btnC').classList.add('active');
  document.getElementById('btnF').classList.remove('active');
  if (lastWeather) renderWeather(lastWeather.wData, lastWeather.name, lastWeather.country);
});
document.getElementById('btnF').addEventListener('click', () => {
  isCelsius = false;
  document.getElementById('btnF').classList.add('active');
  document.getElementById('btnC').classList.remove('active');
  if (lastWeather) renderWeather(lastWeather.wData, lastWeather.name, lastWeather.country);
});

// ── Search events ──────────────────────────────────────────
document.getElementById('searchBtn').addEventListener('click', () => {
  const v = document.getElementById('cityInput').value.trim();
  if (v) fetchWeather(v);
});
document.getElementById('cityInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const v = e.target.value.trim();
    if (v) fetchWeather(v);
  }
});

// ── Default city on load ───────────────────────────────────
fetchWeather('London');
