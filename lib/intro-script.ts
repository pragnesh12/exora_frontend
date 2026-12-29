/**
 * Runs in <head> before the first paint. A repeat view in the same visit, or
 * a reduced motion setting, skips the intro without a flash.
 */
export const introScript = `(function(){var d=document.documentElement;try{if(matchMedia("(prefers-reduced-motion: reduce)").matches||sessionStorage.getItem("exora-intro")){d.classList.add("intro-seen")}else{sessionStorage.setItem("exora-intro","1")}}catch(e){d.classList.add("intro-seen")}})()`;
