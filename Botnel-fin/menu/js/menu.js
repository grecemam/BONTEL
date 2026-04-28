document.getElementById('burger').addEventListener('click', function() {
    document.getElementById('popup').classList.toggle('show');
  
    setTimeout(function() {
      document.body.classList.toggle('noscroll');
    }, 700);
  });
  
  document.getElementById('close-menu').addEventListener('click', function() {
    document.getElementById('popup').classList.remove('show');
    document.body.classList.remove('noscroll');
  });