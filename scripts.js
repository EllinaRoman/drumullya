document.addEventListener('DOMContentLoaded', () => {

    /* ===================== MODAL ===================== */

    const openModalButtons = document.querySelectorAll('[data-open-modal]');
    const closeModalButtons = document.querySelectorAll('[data-close-modal]');
    const dialogs = document.querySelectorAll('dialog');

    openModalButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const modalId = button.getAttribute('data-open-modal');
            const modal = document.getElementById(modalId);
            if (modal) modal.showModal();
        });
    });

    closeModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('dialog');
            if (modal) modal.close();
        });
    });

    dialogs.forEach(dialog => {
        dialog.addEventListener('click', (e) => {
            if (e.target === dialog) dialog.close();
        });
    });

    /* ===================== NEWS BAR CLOSE ===================== */

    const newsClose = document.querySelector('.news__close');
    const newsBar = document.querySelector('.news');

    if (newsClose && newsBar) {
        newsClose.addEventListener('click', () => {
            newsBar.classList.add('hidden');
        });
    }

    /* ===================== MARQUEE ===================== */

    const marquee = document.querySelector('.marquee');
    const marqueeText = document.querySelector('.marquee__text');

    if (marqueeText) {
        const content = marqueeText.innerHTML;

        marqueeText.innerHTML = `<span class="marquee-item">${content}</span>`.repeat(6);

        let x = 0;
        const speed = 1;

        function animateMarquee() {
            x -= speed;
            const itemWidth = marqueeText.firstElementChild.offsetWidth + 40;
            if (Math.abs(x) >= itemWidth) {
                x = 0;
            }
            marqueeText.style.transform = `translateX(${x}px)`;
            requestAnimationFrame(animateMarquee);
        }

        animateMarquee();
    }

});


const burger = document.querySelector('.burger');
const nav = document.querySelector('.header__nav-ul');
const navLinks = document.querySelectorAll('.header__nav-link');

burger.addEventListener('click', () => {

    nav.classList.toggle('active');
    burger.classList.toggle('toggle');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        burger.classList.remove('toggle');
    });
});



const navi = document.querySelector('.navigation');
let navTop = navi.getBoundingClientRect().top + window.scrollY;

window.addEventListener('scroll', () => {
    if (window.scrollY >= navTop) {
        navi.classList.add('is-fixed');
    } else {
        navi.classList.remove('is-fixed');
    }
});
function onNewsClose() {
    navTop = navi.getBoundingClientRect().top + window.scrollY;
}
