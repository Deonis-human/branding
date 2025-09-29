type AccordionInitProps = {
  itemSelector?: string,
  buttonSelector?: string,
  activeClassname?: string,
}

export default function accordionInit({ itemSelector = 'tmpl_hh_accordion__item', buttonSelector = 'button', activeClassname = 'tmpl_hh_active' }: AccordionInitProps) {
  const accordionItemEls = document.querySelectorAll(itemSelector);

  accordionItemEls.forEach(itemEl => {
    const buttonEl = itemEl.querySelector(buttonSelector);

    buttonEl?.addEventListener('click', () => {
      itemEl.classList.toggle(activeClassname);
    })
  });
}

export type AccordionOnToggle = (item: HTMLElement) => void;

type AccordionInitExtendedProps = AccordionInitProps & {
  contentSelector?: string,
  contentInnerSelector?: string,
  collapse?: boolean,
  onToggle?: AccordionOnToggle,
};

export const accordionInitExtended = ({
  itemSelector = '.tmpl_hh_accordion__item',
  buttonSelector = 'button',
  contentSelector = '.tmpl_hh_accordion__content',
  contentInnerSelector = '.tmpl_hh_accordion__content-inner',
  activeClassname = 'tmpl_hh_active',
  collapse = false,
  onToggle,
}: AccordionInitExtendedProps) => {
  const items = document.querySelectorAll<HTMLElement>(itemSelector);

  items.forEach((item, index) => {
    const button = item.querySelector(buttonSelector);
    const content = item.querySelector<HTMLElement>(contentSelector);
    const contentInner = item.querySelector<HTMLElement>(contentInnerSelector);

    if (!button || !content || !contentInner) return;

    const removeMaxHeight = (content: HTMLElement | null) => {
      content?.style.removeProperty('max-height');
    }

    const setMaxHeight = (content: HTMLElement, contentInner: HTMLElement) => {
      content.style.maxHeight = `${contentInner.clientHeight}px`;
    }

    button.addEventListener('click', () => {
      if (collapse) {
        [...Array.from(items).slice(0, index), ...Array.from(items).slice(index + 1)].forEach(item => {
          const content = item.querySelector<HTMLElement>(contentSelector);

          item.classList.remove(activeClassname);
          removeMaxHeight(content);
        });
      }

      item.classList.toggle(activeClassname);

      if (item.classList.contains(activeClassname)) {
        setMaxHeight(content, contentInner);
      } else {
        removeMaxHeight(content);
      }

      if (onToggle) onToggle(item);
    });

    window.addEventListener('resize', () => {
      if (item.classList.contains(activeClassname)) {
        setMaxHeight(content, contentInner);
      }
    });
  })
}
