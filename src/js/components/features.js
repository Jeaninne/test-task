export function initFeaturesToggle() {
    const tabs = document.querySelectorAll('[data-js="tab"]');
    const panels = document.querySelectorAll('[data-js="panel"]');

    tabs.forEach(function(tab){
        tab.addEventListener('click', function(){
            const target = tab.getAttribute('data-tab');

            tabs.forEach(function(t){
                const active = t === tab;
                t.classList.toggle('is-active', active);
                t.setAttribute('aria-selected', active);
            });

            panels.forEach(function(p){
                p.classList.toggle('is-active', p.getAttribute('data-panel') === target);
            });
        });
    });
}