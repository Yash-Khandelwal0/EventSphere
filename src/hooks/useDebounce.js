// function searchEvent(query) {
//   console.log(query);
// }

import { useEffect, useState } from "react";

// function debounce(fn, delay) {
//   let timer;
//   return function abc(...args) {
//     clearTimeout(timer);

//     timer = setInterval(() => {
//       fn(...args);
//     }, delay);
//   };
// }

// const debouncedSearch = debounce(searchEvent, 2000);


export function useDebounce(value , delay = 350) {
   const [deboounceValue , setDebounceValue] = useState(value);


   useEffect(() => {
      const timer = setTimeout(() => {
         setDebounceValue(value);
      }, delay)

      return() => {
         clearTimeout(timer);
      }
   }, [value, delay])

   return deboounceValue;
}