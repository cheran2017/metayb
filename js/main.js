(function ($) {
"use strict";



// meanmenu
$('#mobile-menu').meanmenu({
	meanMenuContainer: '.mobile-menu',
	meanScreenWidth: "992"
});

$('.sidemenu').on('click', function () {
	$('.side-info').addClass('info-open');
	$('.offcanvas-overlay').addClass('overlay-open');
})

$('.side-info-close,.offcanvas-overlay').on('click', function () {
	$('.side-info').removeClass('info-open');
	$('.offcanvas-overlay').removeClass('overlay-open');
})
//Data-Background Js
	$("[data-background").each(function () {
	$(this).css("background-image", "url( " + $(this).attr("data-background") + "  )");
});



// WOW active
new WOW().init();


//login hide show
$('.login').click(function(){
	$('.sm_login_wrapper').fadeToggle();
})

  //sidbar
  $(".open").click(function(){
	$(".mega-sidebar").addClass("open-sidebar");
  });

  $(".close").click(function(){
	$(".mega-sidebar").removeClass("open-sidebar");
  });

//testimonial active
var swiper = new Swiper('.testimonial', {
	pagination: {
	  el: '.swiper-pagination',
	  dynamicBullets: true,
	},
  });

//swiper active
var swiper = new Swiper('.slider-active', {
	direction: 'vertical',
	slidesPerView: 1,
	spaceBetween: 0,
	loop: true,
	pagination: {
	  el: '.swiper-pagination',
	  clickable: true,
	},
});

// Fix Swiper Autoplay
if ($(".slider-active").length > 0) {
    var swiper = new Swiper('.slider-active', {
        direction: 'vertical', // or 'horizontal' based on design preference
        slidesPerView: 1,
        spaceBetween: 0,
        loop: true, // Enables infinite loop
        autoplay: {
            delay: 8000, // Change slides every 8 seconds
            disableOnInteraction: false, // Keeps autoplay running after user interaction
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        speed: 800, // Smooth transition speed
    });
}



var swiper = new Swiper('.video-carousel', {
	slidesPerView: 1,
	spaceBetween: 20,
	loop: true,
	autoplay: {
	   delay: 10000, // Auto-slide every 5 seconds
	   disableOnInteraction: false
	},
	navigation: {
	   nextEl: '.swiper-button-next',
	   prevEl: '.swiper-button-prev'
	}
 });


var swiper = new Swiper('.blog-carousel', {
    slidesPerView: 3,
    spaceBetween: 30,
    loop: true,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
    },
    breakpoints: {
        320: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
    }
});



// Initialize Other Swipers Dynamically with Autoplay
function initializeSwiper(selector, slides = 1) {
    if ($(selector).length > 0) {
        new Swiper(selector, {
            slidesPerView: slides,
            spaceBetween: 30,
            loop: true, // Enable infinite scrolling
            autoplay: {
                delay: 8000,
                disableOnInteraction: false
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev'
            }
        });
    }
}

initializeSwiper('.slider-active2', 1);
initializeSwiper('.testimonial-active', 1);
initializeSwiper('.product-active', 3);
initializeSwiper('.product-active2', 4);
initializeSwiper('.brand-active', 3);
initializeSwiper('.h-2-product-active', 4);
initializeSwiper('.product-page-active', 5);

if ($(".h-2-product-active").length > 0) {
    let swiper = new Swiper('.h-2-product-active', {
        slidesPerView: 4, // Default for larger screens
        spaceBetween: 30,
        loop: true, // Enables infinite scrolling
        autoplay: {
            delay: 3000, // Slides will change every 3 seconds
            disableOnInteraction: false
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev'
        },
        speed: 800, // Smooth transition speed
        loopAdditionalSlides: 4, // Ensures seamless looping
        breakpoints: {
            1024: {
                slidesPerView: 4, // Desktop
            },
            768: {
                slidesPerView: 3, // Tablets
            },
            576: {
                slidesPerView: 2, // Small tablets / Large phones
            },
            320: {
                slidesPerView: 2, // Mobile
            }
        }
    });
}

if ($(".product-page-active").length > 0) {
    let swiper = new Swiper('.product-page-active', {
        slidesPerView: 4, // Default for larger screens
        spaceBetween: 30,
        loop: true, // Enables infinite scrolling
        autoplay: {
            delay: 3000, // Slides will change every 3 seconds
            disableOnInteraction: false
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev'
        },
        speed: 800, // Smooth transition speed
        loopAdditionalSlides: 4, // Ensures seamless looping
        breakpoints: {
            1024: {
                slidesPerView: 4, // Desktop
            },
            768: {
                slidesPerView: 3, // Tablets
            },
            576: {
                slidesPerView: 2, // Small tablets / Large phones
            },
            320: {
                slidesPerView: 2, // Mobile
            }
        }
    });
}

// STICKY HEADER JS
document.addEventListener("DOMContentLoaded", function () {
    const header = document.querySelector(".header-area");
    
    window.addEventListener("scroll", function () {
        if (window.scrollY > 100) { // Change to sticky after 100px scroll
            header.classList.add("sticky-header", "shrink");
        } else {
            header.classList.remove("sticky-header", "shrink");
        }
    });
});
// STICKY HEADER JS

// product countdown
$(".countdown").countdown();

  /* magnificPopup img view */
  $(".popup-image").magnificPopup({
    type: "image",
    gallery: {
      enabled: true
    }
  });

  /* magnificPopup video view */
  $(".popup-video").magnificPopup({
    type: "iframe"
  });

  $(".gota_vertical_menu").click(function(){
	$(".vertical-dropdown").slideToggle(500);
  });

  //filter toggle
  $('.open-filter').click(function(){
	  $('.filter-content').slideToggle();
  })
//  product popup
$('.view').on('click',function() {
	$('.overlay,.product-popup').addClass('show-popup');
});

$('.overlay,.product-p-close').on('click',function() {
	$('.overlay,.product-popup').removeClass('show-popup');
});

$('.cart_close').click(function(){
	$('.add_cart_product').hide();
})





})(jQuery);