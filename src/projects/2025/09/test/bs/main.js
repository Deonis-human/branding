import './main.scss';
import vacancyBlockHandler from '@cases/vacancyBlockHandler';
import 'swiper/swiper.min.css';
import 'swiper/css/effect-fade';
import Swiper, { Navigation, Pagination, EffectFade, Autoplay } from 'swiper';

document.addEventListener('DOMContentLoaded', () => {
  const swiperInit = () => {
    // new Swiper(...параметры);
  }

  try {
    swiperInit();
    vacancyBlockHandler();
  } catch (error) {
    console.log(error)
  }
});
