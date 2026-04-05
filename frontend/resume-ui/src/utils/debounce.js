export function debounce(fn, delay = 800) {
    let timeoutId;
  
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        fn(...args);
      }, delay);
    };
  }