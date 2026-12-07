/* Start the app */
document.querySelectorAll('[data-ic]').forEach(e=>e.innerHTML=ic(e.dataset.ic));
renderNav();refresh();initAuth();
