/* ═══════════════════════════════════════
   EVENTIFY — script.js  (clean rewrite)
═══════════════════════════════════════ */
'use strict';

/* ══ SAMPLE DATA ══ */
const SAMPLE_EVENTS = [
  {id:1,  title:"Bankura Summer Music Festival",   category:"Music",    date:"2025-06-15",time:"17:00",location:"Bankura MMRDA Grounds, West Bengal",           price:1200,type:"paid", tickets:500, sold:378, organizer:"SoundScape Events",  img:"https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&h=400&fit=crop", desc:"A spectacular outdoor music festival featuring India's top artists across three stages with food, art, and unforgettable vibes."},
  {id:2,  title:"Durgapur Tech Summit India 2025",         category:"Tech",     date:"2025-07-08",time:"09:00",location:"City Centre, West Bengal",  price:0,   type:"free",tickets:2000,sold:1456,organizer:"TechIndia Foundation", img:"https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop", desc:"India's premier technology conference with keynotes, workshops, and networking for developers, designers, and entrepreneurs."},
  {id:3,  title:"Gourmet Food & Wine Carnival",   category:"Food",     date:"2025-07-20",time:"12:00",location:"The Lalit Grand, Purulia",        price:2500,type:"paid", tickets:300, sold:219, organizer:"Gastronome Club",    img:"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop", desc:"A curated celebration of India's finest cuisine with celebrity chefs, live cooking demos, and premium wine pairings."},
  {id:4,  title:"Bengaluru Half Marathon 2025",   category:"Sports",   date:"2025-08-03",time:"05:30",location:"Cubbon Park, Bengaluru",            price:500, type:"paid", tickets:10000,sold:8234,organizer:"Run Bengaluru",     img:"https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600&h=400&fit=crop", desc:"Join 10,000 runners in the city's most popular half marathon. Scenic routes through Bengaluru's iconic green spaces."},
  {id:5,  title:"Contemporary Art Exhibition",    category:"Art",      date:"2025-08-12",time:"10:00",location:"NGMA, Mumbai",                      price:0,   type:"free",tickets:1000,sold:342, organizer:"Art Forward",         img:"https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=600&h=400&fit=crop", desc:"Explore cutting-edge works by emerging Indian artists across mediums — painting, sculpture, digital art, and installations."},
  {id:6,  title:"Startup Founders Bootcamp",      category:"Business", date:"2025-08-25",time:"09:30",location:"91springboard, Hyderabad",          price:3500,type:"paid", tickets:120, sold:98,  organizer:"FounderSpace India", img:"https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop", desc:"Intensive 2-day bootcamp for early-stage founders with mentorship from top VCs, product leaders, and entrepreneurs."},
  {id:7,  title:"Stand-Up Comedy Night Special",  category:"Comedy",   date:"2025-09-06",time:"20:00",location:"Canvas Laugh Club, Delhi",          price:800, type:"paid", tickets:250, sold:201, organizer:"Punchline Prod.",    img:"https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=600&h=400&fit=crop", desc:"A hilarious evening with four of India's top comedians. A night full of laughs, relatable humor, and surprise guests."},
  {id:8,  title:"Yoga & Wellness Weekend Retreat",category:"Health",   date:"2025-09-14",time:"07:00",location:"Auroville, Puducherry",             price:4500,type:"paid", tickets:60,  sold:47,  organizer:"Prana Wellness",     img:"https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600&h=400&fit=crop", desc:"A transformative weekend retreat featuring yoga sessions, meditation, Ayurvedic workshops, and wellness coaching."},
  {id:9,  title:"Neon Nights: Electronic Rave",   category:"Music",    date:"2025-09-27",time:"22:00",location:"Warehouse District, Bengaluru",     price:1500,type:"paid", tickets:400, sold:312, organizer:"Bass Collective",    img:"https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop", desc:"A night of pulsating beats, immersive light shows, and world-class DJs. The biggest underground electronic event."},
  {id:10, title:"Kids Science Fair 2025",          category:"Tech",     date:"2025-10-05",time:"10:00",location:"Science City, Kolkata",             price:0,   type:"free",tickets:5000,sold:1203,organizer:"STEM India",          img:"https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=600&h=400&fit=crop", desc:"An engaging fair where young minds present innovative science projects. Inspiring the next generation of scientists."},
  {id:11, title:"Heritage Food Walk: Old Delhi",   category:"Food",     date:"2025-10-18",time:"08:00",location:"Chandni Chowk, Delhi",              price:650, type:"paid", tickets:25,  sold:18,  organizer:"DelhiWalks",         img:"https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&h=400&fit=crop", desc:"A guided culinary walking tour through the lanes of Chandni Chowk — the heart of Delhi's legendary street food culture."},
  {id:12, title:"Photography Masterclass",         category:"Art",      date:"2025-11-02",time:"10:00",location:"Creative Hub, Pune",                price:2200,type:"paid", tickets:30,  sold:27,  organizer:"Lens & Light Studio", img:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=400&fit=crop", desc:"A hands-on workshop covering composition, lighting, editing, and building your creative portfolio with award-winning photographers."},
];

const CATEGORIES = [
  {name:"Music",   icon:"🎵",count:124},
  {name:"Tech",    icon:"💻",count:89},
  {name:"Food",    icon:"🍽",count:67},
  {name:"Sports",  icon:"⚽",count:98},
  {name:"Art",     icon:"🎨",count:45},
  {name:"Business",icon:"💼",count:73},
  {name:"Health",  icon:"🧘",count:38},
  {name:"Comedy",  icon:"😄",count:29},
];

/* Hardcoded upcoming events with full detail */
const UPCOMING_DEMO = [
  {id:1, title:"Mumbai Summer Music Festival",   date:"2025-06-15",time:"17:00",dow:"Sun",location:"MMRDA Grounds, Mumbai",          category:"Music",    price:1200,type:"paid", attendees:"3.2K",color:"#667eea",emoji:"🎵"},
  {id:2, title:"Tech Summit India 2025",         date:"2025-07-08",time:"09:00",dow:"Tue",location:"Bombay Exhibition Centre, Mumbai",category:"Tech",     price:0,   type:"free", attendees:"1.4K",color:"#4ecdc4",emoji:"💻"},
  {id:3, title:"Gourmet Food & Wine Carnival",   date:"2025-07-20",time:"12:00",dow:"Sun",location:"The Lalit Grand, New Delhi",     category:"Food",     price:2500,type:"paid", attendees:"890", color:"#f7971e",emoji:"🍽"},
  {id:4, title:"Bengaluru Half Marathon 2025",   date:"2025-08-03",time:"05:30",dow:"Sun",location:"Cubbon Park, Bengaluru",         category:"Sports",   price:500, type:"paid", attendees:"10K", color:"#11998e",emoji:"⚽"},
  {id:5, title:"Contemporary Art Exhibition",    date:"2025-08-12",time:"10:00",dow:"Tue",location:"NGMA, Mumbai",                   category:"Art",      price:0,   type:"free", attendees:"620", color:"#f953c6",emoji:"🎨"},
  {id:6, title:"Startup Founders Bootcamp",      date:"2025-08-25",time:"09:30",dow:"Mon",location:"91springboard, Hyderabad",       category:"Business", price:3500,type:"paid", attendees:"120", color:"#764ba2",emoji:"💼"},
  {id:7, title:"Stand-Up Comedy Night Special",  date:"2025-09-06",time:"20:00",dow:"Sat",location:"Canvas Laugh Club, Delhi",       category:"Comedy",   price:800, type:"paid", attendees:"250", color:"#ffd93d",emoji:"😄"},
  {id:8, title:"Yoga & Wellness Weekend Retreat",date:"2025-09-14",time:"07:00",dow:"Sun",location:"Auroville, Puducherry",          category:"Health",   price:4500,type:"paid", attendees:"60",  color:"#38ef7d",emoji:"🧘"},
  {id:9, title:"Neon Nights: Electronic Rave",   date:"2025-09-27",time:"22:00",dow:"Sat",location:"Warehouse District, Bengaluru",  category:"Music",    price:1500,type:"paid", attendees:"400", color:"#fc466b",emoji:"🎵"},
  {id:10,title:"Heritage Food Walk: Old Delhi",  date:"2025-10-18",time:"08:00",dow:"Sat",location:"Chandni Chowk, Delhi",           category:"Food",     price:650, type:"paid", attendees:"25",  color:"#f7971e",emoji:"🍽"},
];

/* ══ STATE ══ */
let currentUser      = null;
let allEvents        = [];
let filteredEvents   = [];
let currentPage      = 1;
const PER_PAGE       = 6;
let currentEventId   = null;
let currentEventPrice= 0;
let ticketQty        = 1;
let calDate          = new Date();
let ticketType       = 'free';

/* ══ SLIDESHOW ══ */
let currentSlide = 0;
let slideTimer   = null;
const TOTAL_SLIDES = 5;

function startSlideshow() {
  clearInterval(slideTimer);
  slideTimer = setInterval(nextSlide, 5000);
}
function nextSlide() { goSlide((currentSlide + 1) % TOTAL_SLIDES); }
function prevSlide() { goSlide((currentSlide + TOTAL_SLIDES - 1) % TOTAL_SLIDES); }
function goSlide(n) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.sdot');
  if (!slides.length) return;
  slides[currentSlide].classList.remove('active');
  if (dots[currentSlide]) dots[currentSlide].classList.remove('active');
  currentSlide = n;
  slides[currentSlide].classList.add('active');
  if (dots[currentSlide]) dots[currentSlide].classList.add('active');
  clearInterval(slideTimer);
  slideTimer = setInterval(nextSlide, 5000);
}

/* ══ INIT ══ */
document.addEventListener('DOMContentLoaded', () => {
  // Restore user session
  try { currentUser = JSON.parse(localStorage.getItem('eventify_user') || 'null'); } catch(e){ currentUser = null; }
  // Load events
  reloadEvents();
  // Render
  initTheme();
  renderFeaturedEvents();
  renderCategories();
  renderUpcoming();
  renderAllEvents();
  renderCalendar();
  syncAuthUI();
  loadCreatePreview();
  setupNavbarScroll();
  setupCreateFormListeners();
  updateDashboard();
  startSlideshow();
  // Theme toggle
  document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
});

function reloadEvents() {
  let created = [];
  try { created = JSON.parse(localStorage.getItem('eventify_created_events') || '[]'); } catch(e){}
  allEvents = [...SAMPLE_EVENTS, ...created];
}

/* ══ PAGE NAV ══ */
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById('page-' + name);
  if (el) { el.classList.add('active'); window.scrollTo({top:0,behavior:'smooth'}); }
  document.getElementById('nav-links').classList.remove('mobile-open');
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  if (name === 'dashboard') updateDashboard();
  if (name === 'events')    { reloadEvents(); filterEvents(); }
  if (name === 'calendar')  renderCalendar();
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({behavior:'smooth',block:'start'});
}

/* ══ THEME ══ */
function initTheme() {
  const saved = localStorage.getItem('eventify_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(saved);
}
function toggleTheme() {
  const cur  = document.documentElement.getAttribute('data-theme');
  const next = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('eventify_theme', next);
  updateThemeIcon(next);
}
function updateThemeIcon(t) {
  const i = document.querySelector('#theme-toggle i');
  if (i) i.className = t === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

/* ══ NAVBAR ══ */
function setupNavbarScroll() {
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 10);
  });
}
function toggleMobileNav() {
  document.getElementById('nav-links').classList.toggle('mobile-open');
}

/* ══ FEATURED EVENTS ══ */
function renderFeaturedEvents() {
  const g = document.getElementById('featured-events-grid');
  if (!g) return;
  g.innerHTML = allEvents.slice(0,3).map(eventCardHTML).join('');
}

/* ══ CATEGORIES ══ */
function renderCategories() {
  const g = document.getElementById('categories-grid');
  if (!g) return;
  g.innerHTML = CATEGORIES.map(c => `
    <div class="cat-card" onclick="filterByCategory('${c.name}')">
      <span class="cat-icon">${c.icon}</span>
      <h4>${c.name}</h4>
      <small>${c.count} events</small>
    </div>`).join('');
}
function filterByCategory(cat) {
  showPage('events');
  setTimeout(() => { document.getElementById('filter-category').value = cat; filterEvents(); }, 100);
}

/* ══ UPCOMING EVENTS (hardcoded rich demo) ══ */
function renderUpcoming() {
  const list = document.getElementById('upcoming-list');
  if (!list) return;
  list.innerHTML = UPCOMING_DEMO.map(e => {
    const d   = new Date(e.date + 'T00:00:00');
    const day = d.getDate();
    const mon = d.toLocaleString('en',{month:'short'});
    const priceHTML = e.type === 'free'
      ? '<span class="free-tag">🎟 Free</span>'
      : '₹' + e.price.toLocaleString();
    return `
      <div class="upcoming-item" onclick="openEventDetail(${e.id})">
        <div class="up-date-box" style="background:linear-gradient(135deg,${e.color},${e.color}bb)">
          <span class="day">${day}</span>
          <span class="mon">${mon}</span>
        </div>
        <div class="up-emoji" style="background:${e.color}18">${e.emoji}</div>
        <div class="up-info">
          <h4>${e.title}</h4>
          <div class="up-meta">
            <span><i class="fa-regular fa-clock"></i> ${e.dow}, ${formatTime(e.time)}</span>
            <span><i class="fa-solid fa-location-dot"></i> ${e.location}</span>
            <span><i class="fa-solid fa-users"></i> ${e.attendees} attending</span>
          </div>
        </div>
        <div class="up-right">
          <div class="up-price">${priceHTML}</div>
          <span class="up-cat" style="background:${e.color}18;color:${e.color}">${e.category}</span>
        </div>
      </div>`;
  }).join('');
}

/* ══ ALL EVENTS + FILTER ══ */
function renderAllEvents() { reloadEvents(); filterEvents(); }

function filterEvents() {
  reloadEvents();
  const q   = (document.getElementById('event-search')?.value || '').toLowerCase();
  const cat = document.getElementById('filter-category')?.value || '';
  const pf  = document.getElementById('filter-price')?.value   || '';
  const sf  = document.getElementById('filter-sort')?.value    || 'date';

  filteredEvents = allEvents.filter(e => {
    const mq  = !q   || e.title.toLowerCase().includes(q) || e.location.toLowerCase().includes(q) || e.category.toLowerCase().includes(q);
    const mc  = !cat || e.category === cat;
    const mp  = !pf  || (pf === 'free' ? e.type === 'free' : e.type === 'paid');
    return mq && mc && mp;
  });

  if (sf === 'date')       filteredEvents.sort((a,b) => new Date(a.date) - new Date(b.date));
  else if (sf === 'price-low')  filteredEvents.sort((a,b) => a.price - b.price);
  else if (sf === 'price-high') filteredEvents.sort((a,b) => b.price - a.price);
  else if (sf === 'name')  filteredEvents.sort((a,b) => a.title.localeCompare(b.title));

  currentPage = 1;
  renderEventsPage();
}

function renderEventsPage() {
  const g    = document.getElementById('all-events-grid');
  const info = document.getElementById('results-info');
  if (!g) return;
  const total = filteredEvents.length;
  const start = (currentPage - 1) * PER_PAGE;
  const slice = filteredEvents.slice(start, start + PER_PAGE);

  if (info) info.textContent = total === 0 ? 'No events found' :
    `Showing ${start+1}–${Math.min(start+PER_PAGE,total)} of ${total} events`;

  g.innerHTML = slice.length === 0
    ? `<div class="empty-state" style="grid-column:1/-1"><i class="fa-solid fa-magnifying-glass"></i><p>No events match your search. Try different filters.</p></div>`
    : slice.map(eventCardHTML).join('');

  renderPagination(total);
}

function renderPagination(total) {
  const pg    = document.getElementById('pagination');
  if (!pg) return;
  const pages = Math.ceil(total / PER_PAGE);
  if (pages <= 1) { pg.innerHTML=''; return; }
  let h = '';
  if (currentPage > 1)     h += `<button onclick="goPage(${currentPage-1})"><i class="fa-solid fa-chevron-left"></i></button>`;
  for (let i=1;i<=pages;i++) h += `<button class="${i===currentPage?'active':''}" onclick="goPage(${i})">${i}</button>`;
  if (currentPage < pages) h += `<button onclick="goPage(${currentPage+1})"><i class="fa-solid fa-chevron-right"></i></button>`;
  pg.innerHTML = h;
}
function goPage(n) { currentPage = n; renderEventsPage(); window.scrollTo({top:300,behavior:'smooth'}); }
function clearSearch() { const el=document.getElementById('event-search'); if(el){el.value='';filterEvents();} }

/* ══ EVENT CARD HTML ══ */
function eventCardHTML(e) {
  return `
    <div class="event-card" onclick="openEventDetail(${e.id})">
      <div class="event-card-img">
        <img src="${e.img||'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=400&fit=crop'}" alt="${e.title}" loading="lazy"
             onerror="this.src='https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=400&fit=crop'"/>
        <span class="ev-tag">${e.category}</span>
        <button class="ev-bookmark" onclick="bookmarkEvent(event,${e.id})" title="Save"><i class="fa-regular fa-bookmark"></i></button>
      </div>
      <div class="event-card-body">
        <h3>${e.title}</h3>
        <p>${e.desc}</p>
        <div class="ev-meta">
          <span><i class="fa-regular fa-calendar"></i>${formatDate(e.date)}</span>
          <span><i class="fa-regular fa-clock"></i>${formatTime(e.time)}</span>
          <span><i class="fa-solid fa-location-dot"></i>${e.location}</span>
        </div>
        <div class="card-footer">
          <span class="ev-price ${e.type==='free'?'free':''}">${e.type==='free'?'🎟 Free':'₹'+e.price.toLocaleString()}</span>
          <button class="btn btn-primary btn-sm" onclick="event.stopPropagation();openBooking(${e.id})">Book Now</button>
        </div>
      </div>
    </div>`;
}

function bookmarkEvent(ev, id) {
  ev.stopPropagation();
  let bm = [];
  try { bm = JSON.parse(localStorage.getItem('eventify_bookmarks')||'[]'); } catch(e){}
  const idx = bm.indexOf(id);
  if (idx === -1) { bm.push(id); showToast('Event saved to bookmarks!','success'); }
  else           { bm.splice(idx,1); showToast('Removed from bookmarks','info'); }
  localStorage.setItem('eventify_bookmarks', JSON.stringify(bm));
  const icon = ev.currentTarget.querySelector('i');
  if (icon) icon.className = bm.includes(id) ? 'fa-solid fa-bookmark' : 'fa-regular fa-bookmark';
}

/* ══ EVENT DETAIL ══ */
function openEventDetail(id) {
  reloadEvents();
  const e = allEvents.find(ev => ev.id === id);
  if (!e) return;
  currentEventId    = id;
  currentEventPrice = e.price;
  const avail = (e.tickets||100) - (e.sold||0);
  const pct   = Math.round((e.sold||0) / (e.tickets||100) * 100);

  document.getElementById('event-detail-content').innerHTML = `
    <div class="detail-banner">
      <img src="${e.img||'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&h=500&fit=crop'}" alt="${e.title}"
           onerror="this.src='https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&h=500&fit=crop'"/>
      <span class="ev-tag">${e.category}</span>
    </div>
    <div class="detail-content">
      <div class="detail-main">
        <h1>${e.title}</h1>
        <div class="detail-meta-row">
          <div class="detail-meta-item"><i class="fa-regular fa-calendar"></i><div><strong>${formatDate(e.date)}</strong><small>Date</small></div></div>
          <div class="detail-meta-item"><i class="fa-regular fa-clock"></i><div><strong>${formatTime(e.time)}</strong><small>Time</small></div></div>
          <div class="detail-meta-item"><i class="fa-solid fa-location-dot"></i><div><strong>${e.location}</strong><small>Location</small></div></div>
        </div>
        <p class="detail-desc">${e.desc}</p>
        <div class="organizer-card">
          <div class="org-av">${(e.organizer||'E')[0]}</div>
          <div class="org-info"><strong>${e.organizer||'Event Organizer'}</strong><small>Verified Organizer ✓</small></div>
          <button class="btn btn-ghost btn-sm" style="margin-left:auto">Follow</button>
        </div>
        <div class="detail-reviews">
          <h3>Reviews</h3>
          <div class="review-item"><div class="r-header"><strong>Meera Joshi</strong><span class="t-stars">★★★★★</span></div><p>"Absolutely fantastic event! Well organized, great crowd. Will attend again."</p></div>
          <div class="review-item"><div class="r-header"><strong>Aditya Kumar</strong><span class="t-stars">★★★★☆</span></div><p>"Great experience overall. The venue was superb and timing was perfect."</p></div>
          <div class="review-item"><div class="r-header"><strong>Fatima Sheikh</strong><span class="t-stars">★★★★★</span></div><p>"One of the best events I've attended this year. Highly recommend!"</p></div>
        </div>
      </div>
      <div class="detail-sidebar">
        <div class="ticket-box">
          <h3>Get Tickets</h3>
          <div class="price-display">${e.type==='free'?'Free':'₹'+e.price.toLocaleString()}<small>per ticket</small></div>
          <div class="avail-bar"><div class="avail-fill" style="width:${pct}%"></div></div>
          <p class="avail-text">${avail} of ${e.tickets||100} tickets remaining</p>
          <ul class="ticket-includes">
            <h4>Includes</h4>
            <li><i class="fa-solid fa-check"></i>General Admission</li>
            <li><i class="fa-solid fa-check"></i>Digital Confirmation</li>
            <li><i class="fa-solid fa-check"></i>Entry to All Sessions</li>
            ${e.type==='paid'?'<li><i class="fa-solid fa-check"></i>Exclusive Goodies Bag</li>':''}
          </ul>
          <button class="btn btn-primary btn-full" style="margin-top:20px" onclick="openBooking(${e.id})"><i class="fa-solid fa-ticket"></i>Book Now</button>
          <button class="btn btn-outline btn-full" style="margin-top:10px" onclick="shareEvent(${e.id})"><i class="fa-solid fa-share-nodes"></i>Share Event</button>
        </div>
      </div>
    </div>`;
  showPage('detail');
}

function shareEvent(id) {
  const e = allEvents.find(ev => ev.id === id);
  if (navigator.share) navigator.share({title:e?.title,text:e?.desc,url:window.location.href});
  else { navigator.clipboard.writeText(window.location.href); showToast('Link copied!','success'); }
}

/* ══ BOOKING ══ */
function openBooking(id) {
  if (!currentUser) { showToast('Please login to book tickets','info'); openModal('login-modal'); return; }
  reloadEvents();
  const e = allEvents.find(ev => ev.id === id);
  if (!e) return;
  currentEventId    = id;
  currentEventPrice = e.price;
  ticketQty = 1;
  document.getElementById('booking-event-title-modal').textContent = e.title;
  document.getElementById('ticket-price-label').textContent = e.type==='free' ? 'Free' : '₹'+e.price.toLocaleString()+' each';
  document.getElementById('ticket-qty').textContent = 1;
  document.getElementById('booking-total-price').textContent = e.type==='free' ? 'Free' : '₹'+e.price.toLocaleString();
  document.getElementById('b-name').value  = currentUser.name  || '';
  document.getElementById('b-email').value = currentUser.email || '';
  document.getElementById('payment-section').style.display = e.type==='paid' ? 'block' : 'none';
  document.getElementById('booking-step-1').style.display = 'block';
  document.getElementById('booking-step-2').style.display = 'none';
  openModal('booking-modal');
}

function changeQty(d) {
  ticketQty = Math.max(1, Math.min(10, ticketQty + d));
  document.getElementById('ticket-qty').textContent = ticketQty;
  const tot = currentEventPrice * ticketQty;
  document.getElementById('booking-total-price').textContent = currentEventPrice === 0 ? 'Free' : '₹'+tot.toLocaleString();
}

function confirmBooking() {
  const name  = document.getElementById('b-name').value.trim();
  const email = document.getElementById('b-email').value.trim();
  if (!name)  { showToast('Please enter your name','error'); return; }
  if (!email || !validateEmail(email)) { showToast('Please enter a valid email','error'); return; }
  reloadEvents();
  const e   = allEvents.find(ev => ev.id === currentEventId);
  const ref = 'EVT' + String(Date.now()).slice(-6);
  let bks = [];
  try { bks = JSON.parse(localStorage.getItem('eventify_bookings')||'[]'); } catch(err){}
  bks.push({id:Date.now(),ref,eventId:currentEventId,eventTitle:e?.title,eventDate:e?.date,eventLocation:e?.location,name,email,qty:ticketQty,total:currentEventPrice*ticketQty,status:'Confirmed',bookedAt:new Date().toISOString()});
  localStorage.setItem('eventify_bookings', JSON.stringify(bks));
  document.getElementById('booking-ref-num').textContent = '#'+ref;
  document.getElementById('booking-step-1').style.display = 'none';
  document.getElementById('booking-step-2').style.display = 'block';
  showToast('Booking confirmed! 🎉','success');
  updateDashboard();
}

function formatCard(el) {
  const v = el.value.replace(/\D/g,'').slice(0,16);
  el.value = v.replace(/(.{4})/g,'$1 ').trim();
}

/* ══ CREATE EVENT ══ */
function setTicketType(type) {
  ticketType = type;
  document.getElementById('tt-free').classList.toggle('active', type==='free');
  document.getElementById('tt-paid').classList.toggle('active', type==='paid');
  document.getElementById('price-input').style.display = type==='paid' ? 'block' : 'none';
  updatePreviewPrice();
}

function previewImage(ev) {
  const file = ev.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const src = e.target.result;
    document.getElementById('image-preview').src = src;
    document.getElementById('image-preview').style.display = 'block';
    document.getElementById('upload-placeholder').style.display = 'none';
    document.getElementById('preview-img-card').src = src;
  };
  reader.readAsDataURL(file);
}

function setupCreateFormListeners() {
  ['ce-title','ce-desc','ce-category','ce-date','ce-location','ce-price'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', loadCreatePreview);
  });
}

function loadCreatePreview() {
  const title = document.getElementById('ce-title')?.value || 'Your Event Title';
  const desc  = document.getElementById('ce-desc')?.value  || 'Your event description will appear here…';
  const cat   = document.getElementById('ce-category')?.value || 'Category';
  const date  = document.getElementById('ce-date')?.value || '';
  const loc   = document.getElementById('ce-location')?.value || 'Location TBD';
  const ptEl  = document.getElementById('preview-title'); if(ptEl) ptEl.textContent = title;
  const pdEl  = document.getElementById('preview-desc');  if(pdEl) pdEl.textContent = desc;
  const ptgEl = document.getElementById('preview-tag');   if(ptgEl) ptgEl.textContent = cat;
  const pdtEl = document.getElementById('preview-date');  if(pdtEl) pdtEl.innerHTML = `<i class="fa-regular fa-calendar"></i> ${date ? formatDate(date) : 'Date TBD'}`;
  const plEl  = document.getElementById('preview-loc');   if(plEl) plEl.innerHTML  = `<i class="fa-solid fa-location-dot"></i> ${loc}`;
  updatePreviewPrice();
}

function updatePreviewPrice() {
  const el = document.getElementById('preview-price');
  if (!el) return;
  if (ticketType === 'free') { el.textContent = 'Free'; el.style.color = 'var(--accent2)'; }
  else { const p = parseInt(document.getElementById('ce-price')?.value||0)||0; el.textContent = '₹'+p.toLocaleString(); el.style.color = 'var(--primary)'; }
}

function submitCreateEvent(ev) {
  ev.preventDefault();
  if (!currentUser) { showToast('Please login to create an event','info'); openModal('login-modal'); return; }
  let created = [];
  try { created = JSON.parse(localStorage.getItem('eventify_created_events')||'[]'); } catch(e){}
  const newEv = {
    id:       Date.now(),
    title:    document.getElementById('ce-title').value,
    desc:     document.getElementById('ce-desc').value,
    category: document.getElementById('ce-category').value,
    date:     document.getElementById('ce-date').value,
    time:     document.getElementById('ce-time').value,
    location: document.getElementById('ce-location').value,
    price:    ticketType==='free' ? 0 : parseInt(document.getElementById('ce-price')?.value||0)||0,
    type:     ticketType,
    tickets:  parseInt(document.getElementById('ce-tickets')?.value||100)||100,
    sold:     0,
    img:      document.getElementById('preview-img-card').src || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=400&fit=crop',
    organizer: currentUser.name,
    createdBy: currentUser.email,
  };
  created.push(newEv);
  localStorage.setItem('eventify_created_events', JSON.stringify(created));
  reloadEvents();
  showToast('Event published successfully! 🚀','success');
  document.getElementById('create-event-form').reset();
  document.getElementById('image-preview').style.display = 'none';
  document.getElementById('upload-placeholder').style.display = 'block';
  document.getElementById('preview-img-card').src = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=220&fit=crop';
  ticketType = 'free';
  setTicketType('free');
  loadCreatePreview();
  setTimeout(() => showPage('events'), 1200);
}

/* ══ CALENDAR ══ */
function renderCalendar() {
  reloadEvents();
  const year  = calDate.getFullYear();
  const month = calDate.getMonth();
  const ml    = document.getElementById('cal-month-label');
  if (ml) ml.textContent = calDate.toLocaleString('en',{month:'long',year:'numeric'});

  const days     = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const firstDay = new Date(year,month,1).getDay();
  const daysInM  = new Date(year,month+1,0).getDate();
  const today    = new Date();
  const monthEvs = allEvents.filter(e => { const d=new Date(e.date); return d.getFullYear()===year && d.getMonth()===month; });
  const evDays   = new Set(monthEvs.map(e => new Date(e.date).getDate()));

  let html = days.map(d => `<div class="cal-day-name">${d}</div>`).join('');
  for (let i=0;i<firstDay;i++) html += `<div class="cal-cell other-month"></div>`;
  for (let d=1;d<=daysInM;d++) {
    const isToday = d===today.getDate() && month===today.getMonth() && year===today.getFullYear();
    const hasEv   = evDays.has(d);
    html += `<div class="cal-cell ${isToday?'today':''} ${hasEv?'has-event':''}" onclick="calClick(${year},${month},${d})">
      ${d}${hasEv?'<div class="event-dot"></div>':''}
    </div>`;
  }
  const cg = document.getElementById('cal-grid');
  if (cg) cg.innerHTML = html;

  const el = document.getElementById('calendar-events-list');
  if (!el) return;
  if (!monthEvs.length) { el.innerHTML='<div class="empty-state"><i class="fa-regular fa-calendar-xmark"></i><p>No events this month</p></div>'; return; }
  el.innerHTML = monthEvs.map(e => `
    <div class="cal-ev-item" onclick="openEventDetail(${e.id})">
      <div class="cal-ev-dot"></div>
      <div class="cal-ev-info"><strong>${e.title}</strong><small>${formatDate(e.date)} · ${e.location}</small></div>
    </div>`).join('');
}
function changeMonth(d) { calDate = new Date(calDate.getFullYear(), calDate.getMonth()+d, 1); renderCalendar(); }
function calClick(y,m,d) {
  reloadEvents();
  const evs = allEvents.filter(e => { const dt=new Date(e.date); return dt.getFullYear()===y && dt.getMonth()===m && dt.getDate()===d; });
  if (evs.length) openEventDetail(evs[0].id);
}

/* ══ DASHBOARD ══ */
function updateDashboard() {
  let bks=[], created=[];
  try { bks     = JSON.parse(localStorage.getItem('eventify_bookings')||'[]'); } catch(e){}
  try { created = JSON.parse(localStorage.getItem('eventify_created_events')||'[]'); } catch(e){}
  const userBks     = currentUser ? bks.filter(b => b.email === currentUser.email) : [];
  const userCreated = currentUser ? created.filter(e => e.createdBy === currentUser.email) : [];

  const sbEl = document.getElementById('stat-bookings'); if(sbEl) sbEl.textContent = userBks.length;
  const seEl = document.getElementById('stat-events');   if(seEl) seEl.textContent = userCreated.length;
  const duEl = document.getElementById('dash-user-info'); if(duEl) duEl.textContent = currentUser ? `Welcome, ${currentUser.name}!` : 'Please login';

  // My Bookings
  const bl = document.getElementById('my-bookings-list');
  if (bl) {
    if (!userBks.length) {
      bl.innerHTML = `<div class="empty-state"><i class="fa-solid fa-ticket-simple"></i><p>No bookings yet. <a href="#" onclick="showPage('events');return false;">Browse events</a> to book your first ticket!</p></div>`;
    } else {
      bl.innerHTML = `<div style="overflow-x:auto"><table class="data-table">
        <thead><tr><th>Event</th><th>Date</th><th>Tickets</th><th>Total</th><th>Status</th></tr></thead>
        <tbody>${userBks.map(b=>`<tr>
          <td><strong>${b.eventTitle||'—'}</strong><br><small>${b.eventLocation||''}</small></td>
          <td>${b.eventDate?formatDate(b.eventDate):'—'}</td>
          <td>${b.qty}</td>
          <td>${b.total===0?'Free':'₹'+b.total.toLocaleString()}</td>
          <td><span class="badge badge-green">${b.status}</span></td>
        </tr>`).join('')}</tbody>
      </table></div>`;
    }
  }

  // My Events
  const evl = document.getElementById('my-events-list');
  if (evl) {
    if (!userCreated.length) {
      evl.innerHTML = `<div class="empty-state"><i class="fa-solid fa-calendar-plus"></i><p>No events created yet. <a href="#" onclick="showPage('create');return false;">Create your first event!</a></p></div>`;
    } else {
      evl.innerHTML = `<div style="overflow-x:auto"><table class="data-table">
        <thead><tr><th>Event</th><th>Date</th><th>Category</th><th>Tickets</th><th>Actions</th></tr></thead>
        <tbody>${userCreated.map(e=>`<tr>
          <td><strong>${e.title}</strong></td>
          <td>${formatDate(e.date)}</td>
          <td>${e.category}</td>
          <td>${e.sold||0} / ${e.tickets}</td>
          <td>
            <button class="btn btn-outline btn-sm" onclick="openEventDetail(${e.id})" style="margin-right:6px">View</button>
            <button class="btn btn-danger btn-sm" onclick="deleteMyEvent(${e.id})">Delete</button>
          </td>
        </tr>`).join('')}</tbody>
      </table></div>`;
    }
  }

  // Payments
  const pl = document.getElementById('payments-list');
  if (pl) {
    const paidBks = userBks.filter(b => b.total > 0);
    if (!paidBks.length) {
      pl.innerHTML = `<div class="empty-state"><i class="fa-solid fa-credit-card"></i><p>No payment history yet.</p></div>`;
    } else {
      pl.innerHTML = `<div style="overflow-x:auto"><table class="data-table">
        <thead><tr><th>Ref</th><th>Event</th><th>Amount</th><th>Date</th><th>Status</th></tr></thead>
        <tbody>${paidBks.map(b=>`<tr>
          <td><code>#${b.ref}</code></td>
          <td>${b.eventTitle}</td>
          <td>₹${b.total.toLocaleString()}</td>
          <td>${new Date(b.bookedAt).toLocaleDateString('en-IN')}</td>
          <td><span class="badge badge-green">Paid</span></td>
        </tr>`).join('')}</tbody>
      </table></div>`;
    }
  }

  // Recent Activity
  const ra = document.getElementById('recent-activity');
  if (ra) {
    const acts = [
      ...userBks.map(b=>({icon:'fa-ticket',color:'#667eea22',ic:'#667eea',text:`Booked "${b.eventTitle}"`,time:new Date(b.bookedAt)})),
      ...userCreated.map(e=>({icon:'fa-calendar-plus',color:'#f093fb22',ic:'#f093fb',text:`Created "${e.title}"`,time:new Date()})),
    ].sort((a,b)=>b.time-a.time).slice(0,6);
    if (!acts.length) {
      ra.innerHTML = `<div class="empty-state"><i class="fa-solid fa-clock-rotate-left"></i><p>No recent activity</p></div>`;
    } else {
      ra.innerHTML = acts.map(a=>`
        <div class="activity-item">
          <div class="activity-icon" style="background:${a.color};color:${a.ic}"><i class="fa-solid ${a.icon}"></i></div>
          <p>${a.text}</p>
          <time>${a.time.toLocaleDateString('en-IN')}</time>
        </div>`).join('');
    }
  }

  // Settings prefill
  if (currentUser) {
    const sn = document.getElementById('s-name');  if(sn) sn.value  = currentUser.name  || '';
    const se = document.getElementById('s-email'); if(se) se.value = currentUser.email || '';
    const sb = document.getElementById('s-bio');   if(sb) sb.value  = currentUser.bio   || '';
  }
}

function deleteMyEvent(id) {
  if (!confirm('Delete this event?')) return;
  let created = [];
  try { created = JSON.parse(localStorage.getItem('eventify_created_events')||'[]'); } catch(e){}
  localStorage.setItem('eventify_created_events', JSON.stringify(created.filter(e=>e.id!==id)));
  reloadEvents(); showToast('Event deleted','info'); updateDashboard();
}

function switchTab(name) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.sb-link').forEach(l => l.classList.remove('active'));
  const tc = document.getElementById('tab-'+name); if(tc) tc.classList.add('active');
  const sl = document.querySelector(`[data-tab="${name}"]`); if(sl) sl.classList.add('active');
  const titles = {overview:'Dashboard','my-bookings':'My Bookings','my-events':'My Events',payments:'Payments',reviews:'Reviews',settings:'Settings'};
  const dpt = document.getElementById('dash-page-title'); if(dpt) dpt.textContent = titles[name]||'Dashboard';
}

function saveSettings(ev) {
  ev.preventDefault();
  if (!currentUser) return;
  currentUser.name = document.getElementById('s-name')?.value || currentUser.name;
  currentUser.bio  = document.getElementById('s-bio')?.value  || '';
  localStorage.setItem('eventify_user', JSON.stringify(currentUser));
  const nn = document.getElementById('user-name-nav'); if(nn) nn.textContent = currentUser.name.split(' ')[0];
  showToast('Settings saved!','success');
}

function toggleSidebar() { document.getElementById('sidebar').classList.toggle('open'); }

/* ══ AUTH ══ */
function handleLogin(ev) {
  ev.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  const pass  = document.getElementById('login-pass').value;
  const err   = document.getElementById('login-error');
  let users = [];
  try { users = JSON.parse(localStorage.getItem('eventify_users')||'[]'); } catch(e){}
  const user = users.find(u => u.email===email && u.password===pass);
  if (!user) { err.textContent='Invalid email or password.'; return; }
  err.textContent = '';
  currentUser = {name:user.name, email:user.email};
  localStorage.setItem('eventify_user', JSON.stringify(currentUser));
  syncAuthUI(); closeModal('login-modal');
  showToast(`Welcome back, ${user.name}! 👋`,'success');
  updateDashboard();
}

function handleSignup(ev) {
  ev.preventDefault();
  const name  = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const pass  = document.getElementById('signup-pass').value;
  const pass2 = document.getElementById('signup-pass2').value;
  const err   = document.getElementById('signup-error');
  if (!name||!email||!pass) { err.textContent='All fields are required.'; return; }
  if (!validateEmail(email)){ err.textContent='Please enter a valid email.'; return; }
  if (pass.length < 6)      { err.textContent='Password must be at least 6 characters.'; return; }
  if (pass !== pass2)       { err.textContent='Passwords do not match.'; return; }
  let users = [];
  try { users = JSON.parse(localStorage.getItem('eventify_users')||'[]'); } catch(e){}
  if (users.find(u=>u.email===email)) { err.textContent='Email already registered. Please login.'; return; }
  err.textContent = '';
  users.push({name,email,password:pass});
  localStorage.setItem('eventify_users', JSON.stringify(users));
  currentUser = {name,email};
  localStorage.setItem('eventify_user', JSON.stringify(currentUser));
  syncAuthUI(); closeModal('signup-modal');
  showToast(`Welcome to Eventify, ${name}! 🎉`,'success');
  updateDashboard();
}

function logout() {
  currentUser = null;
  localStorage.removeItem('eventify_user');
  syncAuthUI(); showToast('Logged out successfully','info'); showPage('home');
}

function syncAuthUI() {
  const li = !!currentUser;
  const lb = document.getElementById('login-btn');  if(lb) lb.style.display  = li?'none':'';
  const sb = document.getElementById('signup-btn'); if(sb) sb.style.display = li?'none':'';
  const um = document.getElementById('user-menu');  if(um) um.style.display  = li?'flex':'none';
  if (li) { const nn=document.getElementById('user-name-nav'); if(nn) nn.textContent=currentUser.name.split(' ')[0]; }
}

function toggleUserDropdown() { document.getElementById('user-dropdown')?.classList.toggle('open'); }
document.addEventListener('click', e => {
  if (!e.target.closest('.user-menu')) document.getElementById('user-dropdown')?.classList.remove('open');
});

function togglePass(id) { const el=document.getElementById(id); if(el) el.type=el.type==='password'?'text':'password'; }

/* ══ MODALS ══ */
function openModal(id) { const el=document.getElementById(id); if(el){el.classList.add('open');document.body.style.overflow='hidden';} }
function closeModal(id) { const el=document.getElementById(id); if(el){el.classList.remove('open');document.body.style.overflow='';} }
function closeModalOutside(ev,id) { if(ev.target.id===id) closeModal(id); }
function switchModal(closeId,openId) { closeModal(closeId); setTimeout(()=>openModal(openId),200); }
document.addEventListener('keydown', e => { if(e.key==='Escape') document.querySelectorAll('.modal-overlay.open').forEach(m=>closeModal(m.id)); });

/* ══ TOAST ══ */
function showToast(msg, type='info') {
  const icons={success:'fa-circle-check',error:'fa-circle-xmark',info:'fa-circle-info'};
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<i class="fa-solid ${icons[type]||icons.info}"></i><span>${msg}</span>`;
  document.getElementById('toast-container').appendChild(t);
  setTimeout(()=>{ t.style.opacity='0'; t.style.transform='translateX(28px)'; t.style.transition='all .3s ease'; setTimeout(()=>t.remove(),350); },3000);
}

/* ══ UTILITIES ══ */
function formatDate(s) {
  if (!s) return '';
  return new Date(s+'T00:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
}
function formatTime(t) {
  if (!t) return '';
  const [h,m] = t.split(':').map(Number);
  return `${h%12||12}:${String(m).padStart(2,'0')} ${h>=12?'PM':'AM'}`;
}
function validateEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }