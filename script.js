// main.js — contains JS and jQuery interactions

$(function(){
  // Toggle filters (jQuery effect)
  $('#filterBtn').on('click', function(){
    $('#filters').slideToggle(300);
  });

  // Toggle between grid and list layout
  $('#gridToggle').on('click', function(){
    const $area = $('#listArea');
    $area.toggleClass('row-cols-lg-3 row-cols-lg-1');
    // jQuery fade effect for smoothness
    $area.children().fadeOut(150, function(){
      $(this).fadeIn(150);
    });
  });

  // View button opens modal and populate info (example)
  $('.view-btn').on('click', function(){
    const item = $(this).data('item');
    $('#itemModal .modal-title').text(item);
    $('#itemDesc').text(item + ' — detailed description goes here.');
    var modal = new bootstrap.Modal(document.getElementById('itemModal'));
    modal.show();
  });

  // Bid form validation and submission (client-side example)
  $('#bidForm').on('submit', function(e){
    e.preventDefault();
    const val = Number($('#bidAmount').val());
    if(!val || val <= 0){
      $('#bidMsg').html('<div class="alert alert-danger">Enter a valid bid.</div>');
      return;
    }
    $('#bidMsg').html('<div class="alert alert-success">Your bid of $'+val+' was placed (demo).</div>');
  });

  // Contact form validation using HTML5 + JS
  $('#contactForm').on('submit', function(e){
    e.preventDefault();
    const name = $('#name').val().trim();
    const email = $('#email').val().trim();
    const msg = $('#message').val().trim();
    let ok = true;
    if(!name){ $('#name').addClass('is-invalid'); ok=false; } else { $('#name').removeClass('is-invalid'); }
    if(!email || !/^\S+@\S+\.\S+$/.test(email)){ $('#email').addClass('is-invalid'); ok=false; } else { $('#email').removeClass('is-invalid'); }
    if(!msg){ $('#message').addClass('is-invalid'); ok=false; } else { $('#message').removeClass('is-invalid'); }
    if(!ok){ $('#contactMsg').html('<div class="alert alert-danger">Please fix errors.</div>'); return; }
    // Demo: show success message
    $('#contactMsg').html('<div class="alert alert-success">Thanks, we will contact you soon (demo).</div>');
    $(this)[0].reset();
  });

  // Small UI flourish: fade in the hero on load
  $('.hero').hide().fadeIn(600);
});



$('#toggleLayout').click(function() {
  $('#listingContainer').toggleClass('grid-layout list-layout');
});
