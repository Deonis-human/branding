export const scrollElementIntoView = (element, behavior) => { // 'smooth' | 'instant' | 'auto'
  const scrollTop = window.scrollY || element.scrollTop;
  const finalOffset = element.getBoundingClientRect().top + scrollTop;

  window.parent.scrollTo({
    top: finalOffset,
    behavior: behavior || 'auto',
  });
};

const hrefsScrolling = () => {
  const anchors = document.querySelectorAll('a[href*="#"]');

  for (let anchor of anchors) {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();

      const blockClass = anchor.getAttribute('href').substring(1);

      scrollElementIntoView(document.querySelector(`.tmpl_hh_${blockClass}`), 'smooth');
    });
  }
};

export default hrefsScrolling;