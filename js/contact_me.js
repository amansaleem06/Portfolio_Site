/*!
 * Contact Form Handler
 * Simple form submission without server-side processing
 */

$(function () {
    // Basic form validation and submission
    $("#contactForm").on('submit', function(event) {
        event.preventDefault();
        
        var name = $("#name").val();
        var email = $("#email").val();
        var phone = $("#phone").val();
        var message = $("#message").val();
        
        // Basic validation
        if (!name || !email || !message) {
            alert('Please fill in all required fields (Name, Email, Message).');
            return false;
        }
        
        // Email validation
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return false;
        }
        
        // Disable submit button
        var $submitBtn = $("#sendMessageButton");
        $submitBtn.prop("disabled", true);
        $submitBtn.text("Sending...");
        
        // Simulate form submission (replace with actual form handling)
        setTimeout(function() {
            // Success message
            $("#success").html(
                '<div class="alert alert-success alert-dismissible fade show" role="alert">' +
                '<strong>Thank you!</strong> Your message has been sent successfully. I will get back to you soon.' +
                '<button type="button" class="close" data-dismiss="alert">' +
                '<span>&times;</span></button></div>'
            );
            
            // Reset form
            $("#contactForm")[0].reset();
            
            // Re-enable button
            $submitBtn.prop("disabled", false);
            $submitBtn.text("Send Message");
            
            // Scroll to success message
            $('html, body').animate({
                scrollTop: $("#success").offset().top - 100
            }, 500);
            
            // Hide success message after 5 seconds
            setTimeout(function() {
                $(".alert").fadeOut();
            }, 5000);
        }, 1000);
        
        // For actual email sending, you would integrate with:
        // - EmailJS (https://www.emailjs.com/)
        // - Formspree (https://formspree.io/)
        // - Your own backend API
        // Example with EmailJS:
        /*
        emailjs.send('service_id', 'template_id', {
            from_name: name,
            from_email: email,
            phone: phone,
            message: message
        }).then(function() {
            // Success handling
        }, function(error) {
            // Error handling
        });
        */
        
        return false;
    });
});
