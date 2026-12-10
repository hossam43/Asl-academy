// Before applying
/*
  - apply the sections class in the html
  - apply the style for the html element
  - create the hidden class in css
  - put the dom nodelist in an array
  - create the option with the correct order
*/

// REVEAL One Direction
/**
 * @param {Array|NodeList} allNodeLists  groups (NodeList/Element) or a single NodeList of elements
 * @param {string} classToRemove          class that hides an element until it is in view
 * @param {object|object[]} optionsList   one IntersectionObserver options object, or one per group
 */
export const ob = function (allNodeLists, classToRemove, optionsList) {
  // Users who prefer reduced motion see everything immediately
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const IntersectionObserverCB = (entries, observer) => {
    // Several elements can enter the viewport in the same frame
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove(classToRemove);
      observer.unobserve(entry.target);
    });
  };

  allNodeLists.forEach((nodes, index) => {
    if (!nodes) return;
    const options = Array.isArray(optionsList) ? optionsList[index] : optionsList;
    const elementObserver = new IntersectionObserver(IntersectionObserverCB, options);
    const elements = nodes instanceof Element ? [nodes] : [...nodes];
    elements.forEach((node) => {
      node.classList.add(classToRemove);
      elementObserver.observe(node);
    });
  });
};
