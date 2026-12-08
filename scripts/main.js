// 1. Мобильное меню
const header = document.querySelector('.header');
const burger = document.querySelector('.header__burger');

burger.addEventListener('click', function () {
    header.classList.toggle('header--open');
    burger.setAttribute('aria-expanded', header.classList.contains('header--open'));
});

const links = document.querySelectorAll('.header__panel a');
for (const link of links) {
    link.addEventListener('click', function () {
        header.classList.remove('header--open');
        burger.setAttribute('aria-expanded', 'false');
    });
}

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

// 3. Демонстрационные формы
const forms = document.querySelectorAll('form[data-demo]');
for (const form of forms) {
    form.addEventListener('submit', function (event) {
        event.preventDefault();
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
