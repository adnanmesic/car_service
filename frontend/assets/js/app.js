(function(){
  // Global init or overrides for template behavior can go here.
  // Prevent default form submission reloads in SPA for demo purposes
  document.addEventListener('submit', function(e){
    const form = e.target.closest('form');
    if (form) {
      e.preventDefault();
      alert('Form submit intercepted for SPA demo (Milestone 1).');
    }
  });
})();