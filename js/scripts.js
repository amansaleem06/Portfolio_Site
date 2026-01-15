/*!
 * Portfolio Website Scripts
 * Modern JavaScript for smooth interactions
 */

(function ($) {
    "use strict";

    // Smooth scrolling for navigation links
    $('a[href*="#"]:not([href="#"])').click(function () {
        if (
            location.pathname.replace(/^\//, "") ==
                this.pathname.replace(/^\//, "") &&
            location.hostname == this.hostname
        ) {
            var target = $(this.hash);
            target = target.length
                ? target
                : $("[name=" + this.hash.slice(1) + "]");
            if (target.length) {
                $("html, body").animate(
                    {
                        scrollTop: target.offset().top - 80,
                    },
                    1000,
                    "swing"
                );
                return false;
            }
        }
    });

    // Close responsive menu when a link is clicked
    $(".navbar-nav a").click(function () {
        $(".navbar-collapse").collapse("hide");
    });

    // Navbar shrink on scroll
    var navbarCollapse = function () {
        if ($("#mainNav").offset().top > 100) {
            $("#mainNav").addClass("navbar-shrink");
        } else {
            $("#mainNav").removeClass("navbar-shrink");
        }
    };
    
    // Run on page load and scroll
    navbarCollapse();
    $(window).scroll(navbarCollapse);

    // Add active class to nav items on scroll
    $('body').scrollspy({
        target: '#mainNav',
        offset: 80
    });

    // Portfolio item hover effects
    $('.portfolio-item').hover(
        function() {
            $(this).find('.portfolio-overlay').fadeIn(300);
        },
        function() {
            $(this).find('.portfolio-overlay').fadeOut(300);
        }
    );

    // Gallery item hover effects
    $('.gallery-item').hover(
        function() {
            $(this).find('.gallery-overlay').fadeIn(300);
        },
        function() {
            $(this).find('.gallery-overlay').fadeOut(300);
        }
    );

    // Animate on scroll
    function animateOnScroll() {
        $('.service-card, .portfolio-item, .academic-card, .favorite-card').each(function() {
            var elementTop = $(this).offset().top;
            var elementBottom = elementTop + $(this).outerHeight();
            var viewportTop = $(window).scrollTop();
            var viewportBottom = viewportTop + $(window).height();

            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                $(this).addClass('animated');
            }
        });
    }

    $(window).on('scroll', animateOnScroll);
    animateOnScroll();

    // Form validation
    $('#contactForm').on('submit', function(e) {
        var isValid = true;
        $(this).find('input[required], textarea[required]').each(function() {
            if ($(this).val() === '') {
                isValid = false;
                $(this).addClass('is-invalid');
            } else {
                $(this).removeClass('is-invalid');
            }
        });

        if (!isValid) {
            e.preventDefault();
            alert('Please fill in all required fields.');
        }
    });

    // Remove invalid class on input
    $('.form-control').on('input', function() {
        $(this).removeClass('is-invalid');
    });

})(jQuery);
