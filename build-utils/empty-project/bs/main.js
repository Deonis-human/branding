import './main.scss';
import vacancyBlockHandler from '@cases/vacancyBlockHandler';

document.addEventListener('DOMContentLoaded', () => {
  try {
    vacancyBlockHandler();
  } catch (error) {
    console.log(error)
  }
});
