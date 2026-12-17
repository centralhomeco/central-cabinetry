// Central Cabinetry v2

// NAV
function setMenuOpen(open){
    var links=document.getElementById('navLinks');
    var toggle=document.querySelector('.nav-toggle');
    if(!links||!toggle)return;
    links.classList.toggle('open',open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');
}
function toggleMenu(){
    var links=document.getElementById('navLinks');
    if(links)setMenuOpen(!links.classList.contains('open'));
}
function initNavigation(){
    var links=document.getElementById('navLinks');
    var toggle=document.querySelector('.nav-toggle');
    if(!links||!toggle)return;

    toggle.type='button';
    toggle.setAttribute('aria-controls','navLinks');
    setMenuOpen(false);

    links.querySelectorAll('a').forEach(function(link){
        link.addEventListener('click',function(){setMenuOpen(false)});
    });
}
document.addEventListener('click',function(e){
    var nb=document.querySelector('.navbar');
    if(nb&&!nb.contains(e.target))setMenuOpen(false);
});
document.addEventListener('keydown',function(e){
    if(e.key==='Escape'){
        var links=document.getElementById('navLinks');
        var toggle=document.querySelector('.nav-toggle');
        if(links&&toggle&&links.classList.contains('open')){
            setMenuOpen(false);
            toggle.focus();
        }
    }
});
window.addEventListener('resize',function(){
    if(window.innerWidth>600)setMenuOpen(false);
});

// HOME SHOWCASE
async function initShowcase() {
    const track = document.getElementById('home-showcase-track');
    if (!track) return;

    try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/home_showcase?order=sort_order`, {
            headers: { 'apikey': SUPABASE_ANON, 'Authorization': `Bearer ${SUPABASE_ANON}` }
        });
        const rows = await res.json();
        if (rows.length > 0) {
            track.innerHTML = rows.map(r => {
                const marker = '|||link:';
                const markerIndex = (r.label || '').indexOf(marker);
                const displayLabel = markerIndex === -1 ? (r.label || '') : r.label.slice(0, markerIndex);
                const embeddedLink = markerIndex === -1 ? '' : r.label.slice(markerIndex + marker.length);
                const rawDestination = embeddedLink || r.alt_text || '';
                const destination = (/^https?:\/\//.test(rawDestination) || /^[\w-]+\.html(?:\?|$)/.test(rawDestination))
                    ? rawDestination
                    : '';
                const label = displayLabel ? `<div class="showcase-label">${displayLabel}</div>` : '';
                const preview = window.centralHomeImages ? window.centralHomeImages.previewUrl(r.image_url) : r.image_url;
                return destination
                    ? `<a class="showcase-item" href="${destination}" aria-label="View ${displayLabel || 'showcase item'}"><img src="${preview}" data-full-src="${r.image_url}" loading="lazy" decoding="async" alt="${displayLabel || 'Product Showcase'}">${label}</a>`
                    : `<div class="showcase-item"><img src="${preview}" data-full-src="${r.image_url}" loading="lazy" decoding="async" alt="${displayLabel || 'Product Showcase'}" onclick="openLightbox(this)">${label}</div>`;
            }).join('');
        }
    } catch (err) {
        console.error('Error loading showcase:', err);
    }
}

// HERO CAROUSEL
var slideIndex=0;
function initHero(){
    var slides=document.querySelectorAll('.hero-slide');
    var dotsEl=document.getElementById('heroDots');
    if(!slides.length)return;
    slides.forEach(function(_,i){
        var d=document.createElement('button');
        d.className='hero-dot'+(i===0?' active':'');
        d.type='button';
        d.setAttribute('aria-label','Show slide '+(i+1));
        d.onclick=function(){goToSlide(i)};
        if(dotsEl)dotsEl.appendChild(d);
    });
    var hero = slides[0].closest('.hero');
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    setInterval(function(){
        if (reducedMotion.matches || (hero && (hero.matches(':hover') || hero.contains(document.activeElement)))) return;
        changeSlide(1);
    },5000);
}
function changeSlide(dir){
    var slides=document.querySelectorAll('.hero-slide');
    if(!slides.length)return;
    slides[slideIndex].classList.remove('active');
    slideIndex=(slideIndex+dir+slides.length)%slides.length;
    slides[slideIndex].classList.add('active');
    updateDots();
}
function goToSlide(i){
    var slides=document.querySelectorAll('.hero-slide');
    slides[slideIndex].classList.remove('active');
    slideIndex=i;
    slides[slideIndex].classList.add('active');
    updateDots();
}
function updateDots(){
    document.querySelectorAll('.hero-dot').forEach(function(d,i){
        d.classList.toggle('active',i===slideIndex);
    });
}

// MULTISTEP FORM
function nextStep(n){
    document.querySelectorAll('.form-step').forEach(function(s){s.classList.remove('active')});
    document.querySelectorAll('.step').forEach(function(s){s.classList.remove('active')});
    var step=document.getElementById('step'+n);
    var stepBtn=document.getElementById('step'+n+'btn');
    if(step)step.classList.add('active');
    if(stepBtn)stepBtn.classList.add('active');
}

// LIGHTBOX
function openLightbox(src){
    var lb=document.getElementById('lightbox');
    var img=document.getElementById('lightboxImg');
    var fullSrc=window.centralHomeImages?window.centralHomeImages.fullSource(src):src;
    if(lb&&img){img.src=fullSrc;lb.classList.add('open')}
}
function closeLightbox(){
    var lb=document.getElementById('lightbox');
    if(lb)lb.classList.remove('open');
}

// FORMS
async function submitContact(e){
    e.preventDefault();
    var form=e.target;
    var button=form.querySelector('button[type="submit"]');
    var status=form.querySelector('.contact-form-status');
    var data=new FormData(form);
    var payload={
        name:data.get('name'),
        email:data.get('email'),
        phone:data.get('phone'),
        customerType:data.get('ctype'),
        topic:data.get('topic'),
        message:data.get('message'),
        website:data.get('website')
    };

    button.disabled=true;
    button.textContent='Sending...';
    status.style.color='#555';
    status.textContent='Sending your message...';

    try{
        var response=await fetch('/api/contact',{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify(payload)
        });
        var result=await response.json().catch(function(){return {};});
        if(!response.ok) throw new Error(result.error||'Your message could not be sent.');
        form.reset();
        if (window.centralHomeTrackLead) window.centralHomeTrackLead('contact_form');
        // A delivered outdoor quote has a server-provided receipt. Ignore spam acknowledgements.
        if (payload.topic === 'Outdoor Living' && result.ok === true && result.id &&
            typeof window.gtag === 'function') {
            try {
                window.gtag('event', 'conversion', { send_to: 'AW-17836315268/daV6CMXJ-8gdEISlgrlC' });
            } catch (_) { /* Tracking must not change the form's success state. */ }
        }
        status.style.color='#155724';
        status.textContent='Thank you! Your message was sent successfully.';
    }catch(error){
        status.style.color='#b42318';
        status.textContent=error.message||'Your message could not be sent. Please try again.';
    }finally{
        button.disabled=false;
        button.textContent='Send Message';
    }
}
// Appointment dates follow the Myrtle Beach showroom's time zone.
function appointmentToday() {
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
    return values.year + '-' + values.month + '-' + values.day;
}

function checkAppointmentDate(input) {
    input.min = appointmentToday();
    input.setCustomValidity('');
    if (input.value && input.value < input.min) {
        input.setCustomValidity('Please choose today or a future date.');
    } else if (input.value && new Date(input.value + 'T12:00:00Z').getUTCDay() === 0) {
        input.setCustomValidity('The Myrtle Beach showroom is closed on Sundays. Please choose another day.');
    }
}

function appointmentStepIsValid(form, step) {
    if (step === 2) checkAppointmentDate(form.elements.namedItem('date'));
    const fields = [...form.querySelectorAll('#step' + step + ' input, #step' + step + ' select')];
    const invalid = fields.find(field => !field.checkValidity());
    if (!invalid) return true;
    nextStep(step);
    invalid.reportValidity();
    return false;
}

function advanceAppointment(form, step) {
    if (appointmentStepIsValid(form, step)) nextStep(step + 1);
}

const appointmentForm = document.getElementById('appointment-form');
if (appointmentForm) {
    const appointmentDate = appointmentForm.elements.namedItem('date');
    checkAppointmentDate(appointmentDate);
    appointmentDate.addEventListener('input', () => checkAppointmentDate(appointmentDate));
}

async function submitAppointment(event) {
    event.preventDefault();
    const form = event.currentTarget || event.target;
    if (!appointmentStepIsValid(form, 1) || !appointmentStepIsValid(form, 2)) return;

    const button = form.querySelector('button[type="submit"]');
    if (button.disabled) return;
    const status = form.querySelector('.appointment-form-status');
    const label = button.textContent;
    button.textContent = 'Sending...';
    button.disabled = true;
    status.textContent = '';

    const fields = new FormData(form);
    const payload = { type: 'appointment' };
    for (const name of ['name', 'email', 'phone', 'customerType', 'date', 'time', 'appointmentType', 'notes']) {
        payload[name] = String(fields.get(name) || '').trim();
    }

    try {
        const response = await fetch('/api/send-email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if (!response.ok) throw new Error('Appointment request could not be sent.');
        form.reset();
        nextStep(1);
        status.textContent = 'Appointment request sent. We’ll contact you within 24 hours to confirm.';
        if (window.centralHomeTrackLead) window.centralHomeTrackLead('appointment_form');
    } catch (error) {
        status.textContent = 'We couldn’t send your request. Please try again or call (843) 712-1001.';
    } finally {
        button.textContent = label;
        button.disabled = false;
    }
}

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
        e.preventDefault();
        var t=document.querySelector(this.getAttribute('href'));
        if(t)t.scrollIntoView({behavior:'smooth'});
    });
});



// SEARCH FUNCTIONALITY
const SEARCH_ALIASES = [
    ['cabinet', 'cabinets', 'cabinetry', 'door', 'doors'],
    ['shaker'],
    ['white', 'cream', 'ivory', 'painted'],
    ['gray', 'grey', 'greige', 'charcoal'],
    ['brown', 'wood', 'stain', 'stained', 'natural', 'oak', 'walnut', 'hickory'],
    ['floor', 'flooring', 'floors', 'hardwood', 'wood floor', 'engineered wood', 'engineered hardwood', 'natdura'],
    ['vinyl', 'lvp', 'luxury vinyl', 'luxury vinyl plank', 'spc', 'wpc', 'waterproof', 'unicore'],
    ['outdoor', 'patio', 'backyard', 'outside', 'exterior'],
    ['kitchen', 'grill', 'grilling', 'bbq', 'barbecue', 'island', 'sink', 'refrigerator', 'fridge'],
    ['furniture', 'chair', 'chairs', 'sofa', 'sectional', 'chaise', 'lounge', 'table', 'dining', 'conversation']
];

function normalizeSearchText(value) {
    return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function getSearchTerms(query) {
    const normalized = normalizeSearchText(query);
    if (!normalized) return [];
    const terms = normalized.split(/\s+/).filter(Boolean);
    SEARCH_ALIASES.forEach(function(group) {
        const normalizedGroup = group.map(normalizeSearchText);
        const hasGroupMatch = normalizedGroup.some(function(alias) {
            return normalized === alias || normalized.includes(alias) || alias.includes(normalized) || terms.includes(alias);
        });
        if (hasGroupMatch) {
            normalizedGroup.forEach(function(alias) {
                alias.split(/\s+/).forEach(function(word) {
                    if (word && !terms.includes(word)) terms.push(word);
                });
            });
        }
    });
    return terms;
}

function searchTextMatches(query, text) {
    const normalizedQuery = normalizeSearchText(query);
    if (!normalizedQuery) return true;
    const normalizedText = normalizeSearchText(text);
    if (!normalizedText) return false;
    if (normalizedQuery.split(/\s+/).includes('shaker') && !normalizedText.split(/\s+/).includes('shaker')) return false;
    if (normalizedText.includes(normalizedQuery)) return true;

    return getSearchTerms(normalizedQuery).some(function(term) {
        if (term.length < 2) return false;
        if (normalizedText.includes(term)) return true;
        return normalizedText.split(/\s+/).some(function(word) {
            if (word.length < 4 || term.length < 4) return false;
            return word.includes(term) || term.includes(word);
        });
    });
}

function initSearch() {
    const searchInputs = document.querySelectorAll('.header-search input');
    const searchBtns = document.querySelectorAll('.header-search-btn');

    function handleSearch(input) {
        const query = input.value.trim().toLowerCase();
        if (!query) return;

        window.location.href = 'search.html?q=' + encodeURIComponent(query);
    }

    searchInputs.forEach(input => {
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') handleSearch(this);
        });
    });

    searchBtns.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            handleSearch(searchInputs[index]);
        });
    });
}

function initFooterMemberBadge() {
    const footerCol = document.querySelector('footer .footer-col');
    if (!footerCol || footerCol.querySelector('.footer-member-badge')) return;

    const badge = document.createElement('img');
    badge.className = 'footer-member-badge';
    badge.src = 'images/myrtle-beach-chamber-member-2026-2027.jpg';
    badge.alt = '2026-2027 Myrtle Beach Area Chamber of Commerce member';
    footerCol.appendChild(badge);
}

window.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initHero();
    initSearch();
    initFooterMemberBadge();
    // initShowcase();

    // Inner Image Zoom Feature
    const containers = document.querySelectorAll('.image-zoom-container');
    containers.forEach((container) => {
        const img = container.querySelector('img');
        if (!img) return;

        container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;

            img.style.transformOrigin = `${x}% ${y}%`;
        });

        container.addEventListener('mouseleave', () => {
            img.style.transformOrigin = 'center center';
        });
    });
});
// your existing main.js code above...
