export const getWidth = () => {
  return Math.max(document.documentElement?.clientWidth,
    window.innerWidth || 0
  );
};

export const onResize = (resizeFunc, execute = false) => {
  if (execute) {
    resizeFunc(getWidth());
  }

  window.addEventListener("resize", () => {
    const width = getWidth();
    resizeFunc(width);
  });

  return getWidth();
};