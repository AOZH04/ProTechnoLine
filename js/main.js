(function () {
    'use strict';

    var burger = document.querySelector('.burger');
    var nav = document.querySelector('.main_nav');

    if (burger && nav) {
        burger.addEventListener('click', function () {
            burger.classList.toggle('is_open');
            nav.classList.toggle('is_open');
        });

        nav.addEventListener('click', function (e) {
            if (e.target.tagName === 'A') {
                burger.classList.remove('is_open');
                nav.classList.remove('is_open');
            }
        });
    }

    var forms = document.querySelectorAll('.contact_form, .hero_form');
    forms.forEach(function (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var phone = form.querySelector('input[name="phone"]');
            var name = form.querySelector('input[name="name"]');
            if (!name || !phone || !name.value.trim() || !phone.value.trim()) {
                alert('Пожалуйста, заполните имя и телефон.');
                return;
            }
            alert('Спасибо! Мы свяжемся с вами в ближайшее время.');
            form.reset();
        });
    });
})();
