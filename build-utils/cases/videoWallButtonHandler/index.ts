export const videoWallButtonHandler = (
  selector: string | null = null,
  playVideo: boolean = true,
  onButtonClick: (() => void) | undefined,
  iframeSrc: string | string[] = [],
  iframeTitle: string | string[] = [],
  autoplay: boolean = true,
  iframeAutoplay: boolean = false,
  wallListener: boolean = false,
) => {
  const defaultSelector = 'tmpl_hh_video';
  const videosSections = document.querySelectorAll(`.${selector || defaultSelector}`);

  videosSections.forEach((videoSection, i) => {
    const videoWall = videoSection.querySelector<HTMLElement>(`.${selector || defaultSelector}__wall`);

    if (videoWall) {
      const listenerEl = wallListener ? videoWall : videoWall.querySelector('button');

      listenerEl?.addEventListener('click', () => {
        videoWall.style.display = 'none';

        if (playVideo) {
          const video = videoSection.querySelector('video');
          video?.play();
        }

        if (onButtonClick) {
          onButtonClick();
        }

        if ((Array.isArray(iframeSrc) && iframeSrc.length) || (!Array.isArray(iframeSrc) && iframeSrc)) {
          const videoWrapper = videoSection.querySelector(`.${selector || defaultSelector}__wrapper`);

          (videoWrapper || videoSection).insertAdjacentHTML(
            "afterbegin",
            `<iframe width="560" height="315" 
            src="${Array.isArray(iframeSrc) ? iframeSrc[i] || '' : iframeSrc || ''}${autoplay ? '&autoplay=1' : ''}" 
            title=${Array.isArray(iframeTitle) ? iframeTitle[i] || '' : iframeTitle || ''}frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
          );

          if (iframeAutoplay) {
            const player = videoSection.querySelector('iframe');
            
            player?.contentWindow?.postMessage(JSON.stringify({
              type: 'player:play',
              data: {}
            }), '*');
          }
        }
      });
    }
  });
};

type VideoWallButtonHandlerDestProps = {
  selector?: string | null,
  playVideo?: boolean,
  onButtonClick?: () => void,
  iframeSrc?: string | string[],
  iframeTitle?: string | string[],
  autoplay?: boolean,
  iframeAutoplay?: boolean,
  wallListener?: boolean,
};

export const videoWallButtonHandlerDest = ({
  selector = null, playVideo = true, onButtonClick, iframeSrc, iframeTitle, autoplay, iframeAutoplay, wallListener,
}: VideoWallButtonHandlerDestProps) => {
  videoWallButtonHandler(selector, playVideo, onButtonClick, iframeSrc, iframeTitle, autoplay, iframeAutoplay, wallListener);
};

