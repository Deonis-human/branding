const customTitle = () => {
  const allUl = document.querySelectorAll('.tmpl_hh_content ul');

  allUl.forEach((ul, i) => {
    const ulTitle = ul.previousElementSibling;
    
    if (ulTitle) {
      ulTitle.classList.add('tmpl_hh_content_title');
  
      if (i === 0) {
        ul.previousElementSibling.classList.add('tmpl_hh_content_title--first');
      }
    }
  });
};
export default customTitle;
