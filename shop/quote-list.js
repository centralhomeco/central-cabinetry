'use strict';
(() => {
  const key = 'central-shop-quote-v1';
  const $ = id => document.getElementById(id);
  const dialog = $('quote-list'), items = $('quote-items');
  const status = $('quote-status'), form = $('quote-form');
  const submit = form.querySelector('button[type="submit"]');
  const read = () => {
    try {
      const value = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(value) ? value.filter(i => i && typeof i.id === 'string' &&
        typeof i.name === 'string' && typeof i.detail === 'string').slice(0, 30) : [];
    } catch { return []; }
  };
  let entries = read(), sending = false, sent = false;
  // Use the server's opaque receipt to deduplicate one confirmed quote, not a cart click.
  const trackedReceipts = new Set();
  function trackConfirmedQuote(receipt) {
    // Never create live conversion events in preview or local QA environments.
    if (!['centralhomeco.com', 'www.centralhomeco.com'].includes(location.hostname) ||
        typeof receipt !== 'string' || !/^[A-Za-z0-9_-]{1,64}$/.test(receipt) ||
        trackedReceipts.has(receipt) || typeof window.gtag !== 'function') return;
    trackedReceipts.add(receipt);
    try {
      window.gtag('event', 'conversion', {
        send_to: 'AW-17836315268/daV6CMXJ-8gdEISlgrlC',
        transaction_id: receipt
      });
    } catch { /* Tracking must never invalidate a delivered quote. */ }
  }

  const persist = () => {
    try { localStorage.setItem(key, JSON.stringify(entries)); return true; }
    catch { return false; }
  };
  function redraw() {
    document.querySelectorAll('[data-quote-count]').forEach(n => { n.hidden = entries.length === 0; n.textContent = entries.length ? String(entries.length) : ''; });
    items.replaceChildren();
    for (const item of entries) {
      const li = document.createElement('li'), wrap = document.createElement('div');
      const name = document.createElement('strong'), note = document.createElement('small');
      const remove = document.createElement('button');
      name.textContent = item.name;
      note.textContent = item.id==='layout-indoor' ? item.detail.split('\n').slice(0,3).join(' | ') : item.detail.split('\n')[0];
      if(item.photo){const img=document.createElement('img');img.src='data:image/jpeg;base64,'+item.photo;img.alt='Custom cabinet style reference photo';img.style.cssText='max-width:110px;max-height:90px;object-fit:contain;display:block;margin-top:6px';note.append(img);}
      wrap.append(name, note);
      remove.type = 'button';
      remove.className = 'btn outline';
      remove.textContent = 'Remove';
      remove.disabled = sending;
      remove.setAttribute('aria-label', 'Remove ' + item.name);
      remove.onclick = () => {
        entries = entries.filter(x => x.id !== item.id);
        persist();
        status.textContent = '';
        redraw();
        (items.querySelector('button') || $('quote-close')).focus();
      };
      li.append(wrap, remove);
      items.append(li);
    }
    $('quote-empty').hidden = entries.length > 0 || sent;
    form.hidden = entries.length === 0;
  }
  function save(item, detailLimit = 500) {
    if (sending) return 'Please wait for your request to finish sending.';
    if (!item?.name || typeof item.detail !== 'string') return 'Nothing to add yet.';
    const old = entries.findIndex(i => i.id === item.id);
    if (old < 0 && entries.length >= 30) return 'Your list is full. Remove an item first.';
    const clean = {id:item.id, name:item.name.slice(0,160), detail:item.detail.slice(0,detailLimit), ...(item.id==="layout-indoor" && typeof item.photo==="string" && item.photo.length<=800000 && /^[A-Za-z0-9+/]+={0,2}$/.test(item.photo) ? {photo:item.photo} : {})};
    if (old < 0) entries.push(clean); else entries[old] = clean;
    sent = false;
    status.textContent = '';
    const saved = persist();
    redraw();
    return saved ? (old < 0 ? 'Added to My Quote Cart.' : 'Updated in My Quote Cart.') :
      'Added for this page only. Browser storage is unavailable.';
  }
  window.centralQuoteList = {save};
  document.querySelectorAll('[data-open-quote]').forEach(btn => btn.onclick = () => {
    const product = $('details');
    if (product?.open) product.close();
    redraw();
    if (!dialog.open) dialog.showModal();
    (entries.length && !sending ? $('quote-name') : $('quote-close')).focus();
  });
  $('quote-close').onclick = () => { if (!sending) dialog.close(); };
  dialog.addEventListener('cancel', event => { if (sending) event.preventDefault(); });
  addEventListener('storage', e => {
    if (e.key === key && !sending) { entries = read(); sent = false; redraw(); }
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending || !entries.length || !form.reportValidity()) return;
    const fields = new FormData(form);
    const value = name => (fields.get(name) || '').trim();
    const message = [
      'Shop quote request',
      'Project ZIP: ' + value('zip'),
      'Pickup or delivery: ' + value('method'),
      ...(value('notes') ? ['Project notes: ' + value('notes')] : []),
      '',
      ...entries.map((item,i) => (i+1) + '. ' + item.name + '\n   ' + item.detail),
    ].join('\n');
    if (message.length > 5000) {
      status.textContent = 'This request is too long to send at once. Please remove a few items or shorten the notes.';
      return;
    }
    const payload = {
      name: value('name'), email: value('email'), phone: value('phone'),
      topic: 'Shop Quote Request', message, website: value('website'), ...(entries.find(i=>i.id==='layout-indoor'&&i.photo)?.photo ? {referencePhoto:entries.find(i=>i.id==='layout-indoor'&&i.photo).photo} : {})
    };
    sending = true;
    submit.disabled = true;
    submit.textContent = 'Sending…';
    $('quote-close').disabled = true;
    status.textContent = 'Sending your quote request…';
    redraw();
    try {
      const response = await fetch('/api/contact', {
        method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => null);
      if (result?.preview === true && ['localhost','127.0.0.1'].includes(location.hostname)) {
        status.textContent = 'Preview only: your quote is ready. No email was sent.';
        return;
      }
      if (!response.ok || result?.ok !== true || !result.id) {
        throw new Error('We couldn’t confirm your request was sent.');
      }
      if (result.preview !== true) trackConfirmedQuote(result.id);
      entries = [];
      persist();
      form.reset();
      sent = true;
      status.textContent = 'Your quote request was sent. Our team will follow up to confirm the details. No payment was taken.';
    } catch {
      status.textContent = 'We couldn’t confirm your request was sent. Your list is still here. Try again or call (843) 712-1001.';
    } finally {
      sending = false;
      submit.disabled = false;
      submit.textContent = 'Send Quote Request';
      $('quote-close').disabled = false;
      redraw();
      if (sent) $('quote-close').focus();
    }
  });
  redraw();
  // Only open the list after an on-device designer handoff.
  if (new URLSearchParams(location.search).get('layout-quote') === '1') {
    try {
      const key = 'central-shop-pending-layout-v1';
      const raw = sessionStorage.getItem(key);
      if (raw) {
        sessionStorage.removeItem(key);
        const item = JSON.parse(raw);
        if (['indoor','outdoor'].includes(item.kind) && typeof item.detail === 'string' &&
            item.detail.trim() && item.detail.length <= 4200) {
          const name = item.kind === 'indoor' ? 'Indoor kitchen layout' : 'Outdoor kitchen layout';
          status.textContent = save({id:'layout-'+item.kind,name,detail:item.detail,photo:item.photo},4200);
          dialog.showModal();
          (entries.length ? $('quote-name') : $('quote-close')).focus();
        }
      }
    } catch { /* The normal product quote list is still available. */ }
  }
})();
