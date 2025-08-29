$(document).ready(function() {

function bundleFun(){  
let $slider = $('.index_bundle_save .bundle-slider');
let $progressBar = $('.bundleProgg .progress');
let $progressBarLabel = $('.bundleProgg .slider__label');

  $slider.on('beforeChange', function(event, slick, currentSlide, nextSlide) {
    let slidesToShow = slick.options.slidesToShow;
    if (typeof slidesToShow === 'string') {
      slidesToShow = parseFloat(slidesToShow);
    }
    let totalSlides = Math.max(1, slick.slideCount - Math.floor(slidesToShow));
    let calc = Math.min(100, (nextSlide / totalSlides) * 100);
    $progressBar
      .css('background-size', calc + '% 100%')
      .attr('aria-valuenow', calc);
    $progressBarLabel.text(Math.round(calc) + '% completed');
  });
  
  $slider.slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows:false,
    speed: 400,
    infinite: false, 
    centerMode: false, 
    variableWidth: false,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 2,
        }
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 1.5,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          centerMode: true,
          centerPadding: '90px',
          initialSlide: 1
        }
      },
      {
        breakpoint: 400,
        settings: {
          slidesToShow: 1,
          centerMode: true,
          centerPadding: '50px',
          initialSlide: 1
        }
      }
    ]
  });  

}

bundleFun();

  
  // cart button add to cart add

 const buttons = document.querySelectorAll(".bundle-right .card-action .product-form__submit");
  buttons.forEach(function(btn) {
    btn.textContent = "Add";
  });


  // // collection bundle page
function colBundle(){
    let $slider = $('.collection-bundle-slider');
    let $progressBar = $('.collecBundle .bundle-right .progress');
    let $progressBarLabel = $( '.collecBundle .bundle-right .slider__label' );

    $slider.on('beforeChange', function(event, slick, currentSlide, nextSlide) {
      let slidesToShow = slick.options.slidesToShow;
      if (typeof slidesToShow === 'string') {
        slidesToShow = parseFloat(slidesToShow);
      }
      let totalSlides = Math.max(1, slick.slideCount - Math.floor(slidesToShow));
      let calc = Math.min(100, (nextSlide / totalSlides) * 100);
      $progressBar
        .css('background-size', calc + '% 100%')
        .attr('aria-valuenow', calc);
      $progressBarLabel.text(Math.round(calc) + '% completed');
    });

    $slider.slick({
      slidesToShow: 4,
    slidesToScroll: 1,
    arrows: false,
    speed: 400,
    infinite: false,
    centerMode: false,
    variableWidth: false,
      responsive: [
        {
          breakpoint: 1200,
          settings: {
            slidesToShow: 2,
            centerMode: false
          }
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 2,
            centerMode: true,
            centerPadding: '100px',
            initialSlide: 1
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
        }
      ]
    });
}
colBundle();



  // blog recipes section

  var $recipes_slider = $('.blogSec .recipes-slider');
  var $rec_progressBar = $('.blogSec .progress');
  var $rec_progressBarLabel = $('.blogSec .slider__label');

   $recipes_slider.on('beforeChange', function(event, slick, currentSlide, nextSlide) {
      var slidesToShow = slick.options.slidesToShow;
      if (typeof slidesToShow === 'string') {
        slidesToShow = parseFloat(slidesToShow);
      }
      var totalSlides = Math.max(1, slick.slideCount - Math.floor(slidesToShow));
      var calc = Math.min(100, (nextSlide / totalSlides) * 100);
      $rec_progressBar
        .css('background-size', calc + '% 100%')
        .attr('aria-valuenow', calc);
      $rec_progressBarLabel.text(Math.round(calc) + '% completed');
    });
  
  $recipes_slider.slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    infinite: true,
    centerMode: true, 
    centerPadding: '100px',
    arrows: false,
    dots: false,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
          centerMode: true,
          centerPadding: '70px'
        }
      },
      {
        breakpoint: 768,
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
      }
    ]
  }); 


  // brand story page banner

  $('.cl-bundle-slider-left').slick({
      slidesToShow: 1.3,
      slidesToScroll: 1,
      arrows: false,
      autoplay: true,
      autoplaySpeed: 2000,
      infinite: true      
    });
    $('.cl-bundle-slider-right').slick({
      slidesToShow: 1.3,
      slidesToScroll: 1,
      arrows: false,
      autoplay: true,
      autoplaySpeed: 2000,
      infinite: true,
      // centerMode: false,
      // variableWidth: false,     
    });

     $('.mob-bundle-slider').slick({
      slidesToShow: 1.3,
      slidesToScroll: 1,
      arrows: false,
      autoplay: true,
      autoplaySpeed: 2000,
      infinite: true, 
      responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 3,
          centerMode: true,
          centerPadding: '70px' 
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          centerMode: true,
          centerPadding: '70px'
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
      }
    ]  
    });
    


// faq section brand story page

  const questions = document.querySelectorAll(".faq-question");
  const answers = document.querySelectorAll(".faq-answer");

  questions.forEach(btn => {
    btn.addEventListener("click", function() {
      let id = this.getAttribute("data-faq");

      questions.forEach(q => q.classList.remove("active"));
      answers.forEach(a => a.classList.remove("active"));

      this.classList.add("active");
      document.querySelector("#faq-" + id).classList.add("active");
    });
  });



// home page review slider

  var $slider = $('.reviews-right .reviews-slider');
  var $progressBar = $('.rivsprogress .progress');
  var $progressBarLabel = $( '.rivsprogress .slider__label' );
  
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
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows:false,
    speed: 400,
    infinite: false, 
    centerMode: false, 
    variableWidth: false,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 2,
        }
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 1.5,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1.3,
        }
      },
      {
        breakpoint: 400,
        settings: {
          slidesToShow: 1,
          centerMode: true,
          centerPadding: '40px',
          initialSlide: 1
        }
      }
    ]
  });  


  // faq tab slider
  function initFaqSlider() {
    if ($(window).width() <= 749) {
      if (!$(".faqSlider").hasClass("slick-initialized")) {

     var $slider = $('.faqSlider');
      var $progressBar = $('.faq-questions .progress');
      var $progressBarLabel = $( '.faq-questions .slider__label' );
      
      // $slider.on('beforeChange', function(event, slick, currentSlide, nextSlide) {   
      //   var totalSlides = slick.slideCount - slick.options.slidesToShow; // total moves possible
      //   var calc = (nextSlide / totalSlides) * 100;
        
      //   $progressBar
      //     .css('--background-width', calc + '%')
      //     .attr('aria-valuenow', calc );
        
      //   $progressBarLabel.text( calc + '% completed' );
      // });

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
        slidesToShow: 2,
        slidesToScroll: 1,
        arrows: false,
        speed: 400,
        infinite: false, 
        centerMode: false, 
        variableWidth: false,
      }); 


      }
    } else {
      if ($(".faqSlider").hasClass("slick-initialized")) {
        $(".faqSlider").slick("unslick");
      }
    }
  }

  // run on load
  $(document).ready(function () {
    initFaqSlider();
  });

  // run on resize
  $(window).on("resize", function () {
    initFaqSlider();
  });



// product slider

 $('.product-main-slider').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
    asNavFor: '.product-thumb-slider'
});
$('.product-thumb-slider').slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    vertical:true,
    asNavFor: '.product-main-slider',
    dots: false,
    focusOnSelect: true,
    verticalSwiping:true,
    responsive: [
    {
        breakpoint: 992,
        settings: {
          vertical: false,
        }
    },
    {
      breakpoint: 768,
      settings: {
        vertical: false,
      }
    },
    {
      breakpoint: 580,
      settings: {
        vertical: false,
        slidesToShow: 3,
      }
    },
    {
      breakpoint: 400,
      settings: {
        vertical: false,
        slidesToShow: 3,
      }
    }
    ]
});


  
// document end
});



// javascript

document.addEventListener("DOMContentLoaded", function () {

  // counter section

  const counters = document.querySelectorAll(".counter-number");
  const speed = 200;

  counters.forEach(counter => {
    let value = counter.getAttribute("data-value").trim();

    // Separate number and suffix (M, K, B etc.)
    let match = value.match(/^([\d\.]+)([a-zA-Z]*)$/);
    if (!match) {
      counter.innerText = value; // fallback if not matching
      return;
    }

    let target = parseFloat(match[1]);
    let suffix = match[2] || "";

    let count = 0;
    let increment = target / speed;

    function animate() {
      if (count < target) {
        count += increment;
        counter.innerText = Math.floor(count) + suffix;
        setTimeout(animate, 30);
      } else {
        counter.innerText = target + suffix; // final exact value
      }
    }

    animate();
  });




  // faq Section
   const questions = document.querySelectorAll(".faq-question");
  const answers = document.querySelectorAll(".faq-answer");

  questions.forEach(btn => {
    btn.addEventListener("click", function() {
      let id = this.getAttribute("data-faq");

      questions.forEach(q => q.classList.remove("active"));
      answers.forEach(a => a.classList.remove("active"));

      this.classList.add("active");
      document.querySelector("#faq-" + id).classList.add("active");
    });
  });


  // document end
});