const initTabs = (tabs, tabClassName) => {
  const activeTab = document.querySelector(`.${tabClassName}--active`);

  toggleTabs(tabs, activeTab?.attributes['data-tab'].value, tabClassName);
}

const toggleTabs = (tabs, activeTabId, tabClassName) => {
  tabs.forEach(section => {
    if (section.attributes['data-tab'].value.split(', ').some(tab => tab === activeTabId)) {
      section.classList.add(`${tabClassName}--active`)
    } else {
      section.classList.remove(`${tabClassName}--active`)
    }
  })
}

export const navigate =
  (action, tabClassName = "tmpl_hh_tab", buttonActiveClassName = 'tmpl_hh_nav__button--active') => {
    const nav = document.querySelector('.tmpl_hh_nav');
    const buttons = nav.querySelectorAll('.tmpl_hh_nav__button');
    const tabs = document.querySelectorAll(`.${tabClassName}`);

    initTabs(tabs, tabClassName);

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        buttons.forEach(item => item.classList.remove(buttonActiveClassName));
        button.classList.add(buttonActiveClassName);
        const buttonTabValue = button.attributes['data-tab'].value;

        toggleTabs(tabs, buttonTabValue, tabClassName);

        // tabs.forEach(section => {
        //   if (section.attributes['data-tab'].value.split(', ').some(tab => tab === button.attributes['data-tab'].value)) {
        //     section.classList.add(`${tabClassName}--active`)
        //   } else {
        //     section.classList.remove(`${tabClassName}--active`)
        //   }
        // })

        if (action && typeof action === 'function') {
          action(buttonTabValue);
        }
      })
    });
  }

export const navigateWithDest = ({ action, tabClassName, buttonActiveClassName }) => {
  navigate(action, tabClassName, buttonActiveClassName);
}

export const burgerButtonHandler = () => {
  const hamburger = document.querySelector('.tmpl_hh_burger');
  const navMenu = document.querySelector('.tmpl_hh_nav');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('tmpl_hh_burger--active');
    navMenu.classList.toggle('tmpl_hh_nav--active');
  });

  document.querySelectorAll('.tmpl_hh_nav__button').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('tmpl_hh_burger--active');
    navMenu.classList.remove('tmpl_hh_nav--active');
  }))
}