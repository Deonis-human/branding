import hrefsScrolling from '@cases/scroll';

const vacancyBlockHandler = (scrollFlag = true) => {
  const vacancyBlock = document.querySelector('.tmpl_hh_vacancy_block');
  const vacancyButtons = document.querySelectorAll('[href="#vacancy_block"]');
  const blokDesktop = document.querySelectorAll('.UNSAFE-employer-branded-is-desktop');
  const devBlock = document.querySelector('body')

  if (scrollFlag) hrefsScrolling();

  const toggleVacancy = (style) => {
    vacancyBlock.style.display = style;
    vacancyButtons.forEach(btn => btn.style.display = style);
  }

  if (!blokDesktop.length > 0 && !devBlock.classList.contains('CLASS_FOR_DEV_MODE_DO_NOT_DELETE')) {
    toggleVacancy('none');
  } else {
    toggleVacancy('');
  }
};

export default vacancyBlockHandler;