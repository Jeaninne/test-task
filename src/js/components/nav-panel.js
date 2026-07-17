function initNavDropdowns(nav) {
    const items = nav.querySelectorAll('[data-js="nav-item"]');
    const overlay = document.getElementById('overlay');

    function getPanel(toggle) {
        const id = toggle.getAttribute('aria-controls');
        return id ? document.getElementById(id) : null;
    }

    function updateNavState() {
        const hasOpen = Array.from(items).some(
            (item) => item.querySelector('[data-js="nav-item-toggle"]')?.getAttribute('aria-expanded') === 'true'
        );
        nav.classList.toggle('Nav--open', hasOpen);
    }

    function closeAll(exceptToggle) {
        items.forEach((item) => {
            const toggle = item.querySelector('[data-js="nav-item-toggle"]');
            if (!toggle || toggle === exceptToggle) return;

            toggle.setAttribute('aria-expanded', 'false');
            const panel = getPanel(toggle);
            if (panel) panel.hidden = true;
        });
        if (overlay) overlay.hidden = true;
        updateNavState();
    }

    items.forEach((item) => {
        const toggle = item.querySelector('[data-js="nav-item-toggle"]');
        if (!toggle) return;

        toggle.addEventListener('click', () => {
            const isOpen = toggle.getAttribute('aria-expanded') === 'true';
            closeAll(toggle);
            toggle.setAttribute('aria-expanded', String(!isOpen));
            const panel = getPanel(toggle);
            if (panel) panel.hidden = isOpen;
            if (overlay) overlay.hidden = isOpen;
            updateNavState();
        });
    });

    document.addEventListener('click', (e) => {
        if (overlay && overlay.contains(e.target)) return;
        if (!nav.contains(e.target)) closeAll();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeAll();
    });

    return closeAll;
}

function initNavScrollState(nav) {
    function update() {
        nav.classList.toggle('Nav--scrolled', window.scrollY > 0);
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
}

function initMobileNavToggle(nav, toggleButton) {
    const overlay = document.getElementById('overlay');
    function setOpen(isOpen) {
        if (overlay) overlay.hidden = !isOpen;
        nav.classList.toggle('Nav--mobileOpen', isOpen);
        toggleButton.setAttribute('aria-expanded', String(isOpen));
        const label = toggleButton.querySelector('[data-js="nav-mobile-toggle-label"]');
        if (label) label.textContent = isOpen ? 'Close' : 'Menu';
    }

    toggleButton.addEventListener('click', () => {
        setOpen(toggleButton.getAttribute('aria-expanded') !== 'true');
    });

    return () => setOpen(false);
}

export function initNavPanel() {
    const nav = document.getElementById('mainNav');
    const mobileToggle = document.getElementById('navMobileToggle');
    const overlay = document.getElementById('overlay');

    if (!nav) return;

    const closeDropdowns = initNavDropdowns(nav);
    const closeMobileMenu = mobileToggle ? initMobileNavToggle(nav, mobileToggle) : null;
    initNavScrollState(nav);

    const navBreakpoint = window.matchMedia('(max-width: 900px)');
    navBreakpoint.addEventListener('change', () => {
        closeDropdowns();
        if (closeMobileMenu) closeMobileMenu();
        if (overlay) overlay.hidden = true;
    });
}