function throttle(fn, delay) {
  let shouldWait = false;

  return function (...args) {
    if (shouldWait) rreturn;
    fn(...args);
    shouldWait = true;

    setInterval(() => {
      shouldWait = false;
    }, delay);
  };
}