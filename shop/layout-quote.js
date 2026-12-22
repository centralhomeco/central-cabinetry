'use strict';
window.centralHomeLayoutQuote = (kind, detail, status, photo = "") => {
    if (!['indoor', 'outdoor'].includes(kind) || !detail.trim()) return;
    if (detail.length > 4200) {
        status.textContent = 'This layout is too long for the quote list. Download or copy the layout and email sales@centralhomeco.com instead.';
        return;
    }
    try {
        sessionStorage.setItem('central-shop-pending-layout-v1', JSON.stringify({kind, detail, ...(photo ? {photo} : {})}));
        window.location.assign(kind === 'indoor' ? '/cabinet-styles.html?layout-quote=1' : '/outdoor.html?tab=kitchens&layout-quote=1');
    } catch {
        status.textContent = 'The browser could not open your quote list. Download or copy the layout and email sales@centralhomeco.com instead.';
    }
};
