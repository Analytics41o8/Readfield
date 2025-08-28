$(document).ready(function () {
  function initSlider($slider, $progressBar, $progressBarLabel) {
    $slider.on('beforeChange', function(event, slick, currentSlide, nextSlide) {
      var slidesToShow = slick.options.slidesToShow;
      if (typeof slidesToShow === 'string') {
        slidesToShow = parseFloat(slidesToShow);
      }
      var totalSlides = Math.max(1, slick.slideCount - Math.floor(slidesToShow));
      var calc = Math.min(100, (nextSlide / totalSlides) * 100);
      $progressBar
        .css('background-size', calc + '% 100%')
        .attr('aria-valuenow', calc);
      $progressBarLabel.text(Math.round(calc) + '% completed');
    });

    $slider.slick({
      slidesToShow: 3, // desktop
      slidesToScroll: 1,
      infinite: false,
      arrows: false,
      dots: false,
      responsive: [
        {
          breakpoint: 992,
          settings: {
            slidesToShow: 2,
            centerMode: false,
            centerPadding: '0'
          }
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 1,
            centerMode: true,
            centerPadding: '70px',
            initialSlide: 1
          }
        },
        {
          breakpoint: 376,
          settings: {
            slidesToShow: 1,
            centerMode: true,
            centerPadding: '35px'
          }
        }
      ]
    });
  }

  // ✅ Init slider for the active tab on page load
  var $activeTab = $('.tab-pane.active');
  var $slider = $activeTab.find('.steps-slider');
  var $progressBar = $activeTab.find('.progress');  // Targeting .progress directly
  var $progressBarLabel = $activeTab.find('.slider__label');  // Targeting .slider__label directly
  initSlider($slider, $progressBar, $progressBarLabel);

  // Tabs switch
  $('.tab-btn').click(function () {
    var tab_id = $(this).data('tab');

    $('.tab-btn').removeClass('active');
    $('.tab-pane').removeClass('active');

    $(this).addClass('active');
    $('#' + tab_id).addClass('active');

    var $slider = $('#' + tab_id).find('.steps-slider');
    var $progressBar = $('#' + tab_id).find('.progress');  // Directly targeting .progress
    var $progressBarLabel = $('#' + tab_id).find('.slider__label');  // Directly targeting .slider__label

    if (!$slider.hasClass('slick-initialized')) {
      initSlider($slider, $progressBar, $progressBarLabel);
    } else {
      $slider.slick('setPosition');
    }
  });
});
