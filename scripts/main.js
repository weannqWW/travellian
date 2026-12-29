// 1. Мобильное меню
const header = document.querySelector('.header');
const burger = document.querySelector('.header__burger');

function setMenu(open) {
    header.classList.toggle('header--open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

burger.addEventListener('click', function () {
    setMenu(!header.classList.contains('header--open'));
});

for (const link of document.querySelectorAll('.header__panel a')) {
    link.addEventListener('click', function () {
        setMenu(false);
    });
}

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && header.classList.contains('header--open')) {
        setMenu(false);
        burger.focus();
    }
});

// 2. Стрелки всех каруселей
const groups = document.querySelectorAll('[data-carousel-controls]');
for (const group of groups) {
    const carousel = document.getElementById(group.dataset.carouselControls + '-slides');
    const prev = group.querySelector('.arrows__button--prev');
    const next = group.querySelector('.arrows__button--next');
    const cards = carousel.querySelectorAll('.carousel__list > li');

    prev.addEventListener('click', function () {
        const step = cards[1].offsetLeft - cards[0].offsetLeft;
        carousel.scrollBy(-step, 0);
    });
    next.addEventListener('click', function () {
        const step = cards[1].offsetLeft - cards[0].offsetLeft;
        carousel.scrollBy(step, 0);
    });
}

// 3. Проверка порядка дат и демонстрационные формы
const booking = document.querySelector('#booking');
const checkIn = booking.elements.namedItem('check-in');
const checkOut = booking.elements.namedItem('check-out');

function checkDates() {
    const wrongOrder = checkIn.value && checkOut.value && checkOut.value <= checkIn.value;
    checkOut.setCustomValidity(wrongOrder ? 'Дата выезда должна быть позже даты заезда.' : '');
}

checkIn.addEventListener('input', checkDates);
checkOut.addEventListener('input', checkDates);

for (const form of document.querySelectorAll('form[data-demo]')) {
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (form === booking) {
            checkDates();
            if (!booking.reportValidity()) return;
        }
        alert('Это демо сайта');
    });
}

// 4. Поднятие второй фотографии в галерее
const gallery = document.querySelector('#gallery-slides');
const photos = gallery.querySelectorAll('.gallery__item');

gallery.addEventListener('scroll', function () {
    const step = photos[1].offsetLeft - photos[0].offsetLeft;
    const index = Math.round(gallery.scrollLeft / step);

    gallery.dataset.raisedPhoto = index + 2;
});
