import './main.scss';
import customTitle from '@cases/titleUl';

document.addEventListener('DOMContentLoaded', () => {
  try {
    customTitle();
  } catch (error) {
    console.log(error)
  }
});
