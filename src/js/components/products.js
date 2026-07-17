export function initProductsAccordion() {
    const desktopItems = Array.prototype.slice.call(document.querySelectorAll('[data-js="product-item"]'));
    const mobileCards = Array.prototype.slice.call(document.querySelectorAll('[data-js="product-card"]'));
    const mobileTrack = document.querySelector('[data-js="products-track"]');
    const dotsWrap = document.getElementById("mobileDots");
    const mediaImages = Array.prototype.slice.call(document.querySelectorAll('[data-js="product-media-image"]'));
    if (!mobileTrack || !dotsWrap) return;

    let activeIndex = 0;
    let isProgrammaticScroll = false;

    
    desktopItems.forEach(function (li, index) {
        li.querySelector('[data-js="product-item-button"]').addEventListener("click", function () {
            setActive(index, { syncMobile: true });
        });
    });

    
    const dotButtons = mobileCards.map(function (card, index) {
        const title = card.querySelector('[data-js="product-card-title"]').textContent;
        const dot = document.createElement("button");
        dot.className = "dot";
        dot.type = "button";
        dot.setAttribute("aria-label", title);
        dot.addEventListener("click", function () {
            setActive(index, { syncMobile: true });
        });
        dotsWrap.appendChild(dot);
        return dot;
    });

    
    mobileTrack.addEventListener("scroll", function () {
        if (isProgrammaticScroll) return;
        window.clearTimeout(mobileTrack._t);
        mobileTrack._t = window.setTimeout(function () {
            const trackRect = mobileTrack.getBoundingClientRect();
            const center = trackRect.left + trackRect.width / 2;
            let closest = 0;
            let closestDist = Infinity;
            mobileCards.forEach(function (card, index) {
                const rect = card.getBoundingClientRect();
                const cardCenter = rect.left + rect.width / 2;
                const dist = Math.abs(cardCenter - center);
                if (dist < closestDist) {
                    closestDist = dist;
                    closest = index;
                }
            });
            setActive(closest, { syncMobile: false });
        }, 80);
    }, { passive: true });

    
    function setActive(index, options) {
        options = options || {};
        activeIndex = index;

        desktopItems.forEach(function (li, i) {
            const isActive = i === index;
            li.classList.toggle("is-active", isActive);
            li.querySelector('[data-js="product-item-button"]').setAttribute("aria-expanded", String(isActive));
        });

        dotButtons.forEach(function (dot, i) {
            dot.classList.toggle("is-active", i === index);
        });

        mediaImages.forEach(function (img, i) {
            img.classList.toggle("is-active", i === index);
        });

        if (options.syncMobile !== false) {
            isProgrammaticScroll = true;
            mobileCards[index].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
            window.setTimeout(function () { isProgrammaticScroll = false; }, 400);
        }
    }

    
    setActive(0, { syncMobile: false });
}
