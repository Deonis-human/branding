/** @format */

import './main.scss';
import 'swiper/swiper.min.css';
import 'swiper/css/effect-fade';
import Swiper, { Navigation, Pagination, EffectFade, Autoplay } from 'swiper';

document.addEventListener('DOMContentLoaded', () => {
  new Swiper('.tmpl_hh_ .swiper', {
    loop: true,
    modules: [Navigation, Pagination, EffectFade, Autoplay],
    effect: 'fade',
    fadeEffect: {
      crossFade: true,
    },
    autoplay: {
      delay: 3000,
    },

    pagination: {
      el: '.tmpl_hh_ .swiper-pagination',
      clickable: true,
      bulletClass: 'tmpl_hh_swiper__pagination-bullet',
      bulletActiveClass: 'tmpl_hh_swiper__pagination-bullet-active',
    },

    navigation: {
      nextEl: '.tmpl_hh_ .swiper-button-next',
      prevEl: '.tmpl_hh_ .swiper-button-prev',
    },
  });
});
