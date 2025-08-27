$(document).ready(function () {
  function initSlider($slider, $progressBar, $progressBarLabel) {
    $slider.on('beforeChange', function (event, slick, currentSlide, nextSlide) {
      var totalSlides = slick.slideCount - slick.options.slidesToShow;
      if (totalSlides < 1) totalSlides = 1;

      var calc = (nextSlide / totalSlides) * 100;

      $progressBar.css('--background-width', calc + '%').attr('aria-valuenow', calc);

      $progressBarLabel.text(calc + '% completed');
    });

    $slider.slick({
      slidesToShow: 3, // desktop
      slidesToScroll: 1,
      infinite: false,
      arrows: false,
      dots: false,
      responsive: [
        { breakpoint: 1024, settings: { slidesToShow: 2 } }, // tablet
        { breakpoint: 768, settings: { slidesToShow: 1 } }, // mobile
      ],
    });
  }

  // ✅ Init slider for the tab that is active on load
  var $activeTab = $('.tab-pane.active');
  var $slider = $activeTab.find('.steps-slider');
  var $progressBar = $activeTab.find('.progress-tab');
  var $progressBarLabel = $activeTab.find('.slider__label-tab');
  initSlider($slider, $progressBar, $progressBarLabel);

  // Tabs switch
  $('.tab-btn').click(function () {
    var tab_id = $(this).data('tab');

    $('.tab-btn').removeClass('active');
    $('.tab-pane').removeClass('active');

    $(this).addClass('active');
    $('#' + tab_id).addClass('active');

    var $slider = $('#' + tab_id).find('.steps-slider');
    var $progressBar = $('#' + tab_id).find('.progress-tab');
    var $progressBarLabel = $('#' + tab_id).find('.slider__label-tab');

    if (!$slider.hasClass('slick-initialized')) {
      initSlider($slider, $progressBar, $progressBarLabel);
    } else {
      $slider.slick('setPosition');
    }
  });
});
