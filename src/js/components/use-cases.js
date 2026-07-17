export function initUseCasesCarousel(){
    const track = document.getElementById('ucTrack');
    if (!track) return;

    const cards = Array.prototype.slice.call(track.children);
    const total = cards.length;

    const prevBtn = document.querySelector('[data-js="uc-arrow"][data-dir="prev"]');
    const nextBtn = document.querySelector('[data-js="uc-arrow"][data-dir="next"]');
    const counterCurrent = document.querySelector('[data-js="uc-counter-current"]');
    const counterTotal = document.querySelector('[data-js="uc-counter-total"]');

    let currentIndex = 0;
    let cardsPerView = getCardsPerView();

    counterTotal.textContent = total;

    function getCardsPerView(){
        return window.innerWidth >= 1024 ? 2 : 1;
    }

    function getStep(){
        const card = cards[0];
        const gap = parseFloat(getComputedStyle(track).gap) || 0;
        return card.getBoundingClientRect().width + gap;
    }

    function render(){
        const step = getStep();
        track.style.transform = 'translateX(-' + (currentIndex * step) + 'px)';

        cards.forEach(function(card, i){
            const rel = i - currentIndex;
            card.classList.remove('is-prev', 'is-active', 'is-next', 'is-hidden');

            if (rel === -1){
                card.classList.add('is-prev');
            } else if (rel >= 0 && rel < cardsPerView){
                card.classList.add('is-active');
            } else if (rel === cardsPerView){
                card.classList.add('is-next');
            } else {
                card.classList.add('is-hidden');
            }
        });

        counterCurrent.textContent = currentIndex + 1;
        prevBtn.disabled = currentIndex <= 0;
        nextBtn.disabled = currentIndex >= total - cardsPerView;
    }

    function goNext(){
        if (currentIndex < total - cardsPerView){
            currentIndex++;
            render();
        }
    }

    function goPrev(){
        if (currentIndex > 0){
            currentIndex--;
            render();
        }
    }

    nextBtn.addEventListener('click', goNext);
    prevBtn.addEventListener('click', goPrev);

    let resizeTimer;
    window.addEventListener('resize', function(){
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function(){
            cardsPerView = getCardsPerView();
            currentIndex = Math.min(currentIndex, Math.max(0, total - cardsPerView));
            render();
        }, 100);
    });

    render();
}