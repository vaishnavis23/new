document.addEventListener('DOMContentLoaded', function () {
  // Booking Form
  const bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const email = document.getElementById('email').value.trim();
      const service = document.getElementById('service').value;
      const datetime = document.getElementById('datetime').value;
      const formMessage = document.getElementById('form-message');

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneRegex = /^\+?[\d\s-]{10,}$/;

      if (!name || !phone || !email || !service || !datetime) {
        formMessage.classList.remove('d-none', 'alert-success');
        formMessage.classList.add('alert-danger');
        formMessage.textContent = 'Please fill out all fields.';
        return;
      }

      if (!emailRegex.test(email)) {
        formMessage.classList.remove('d-none', 'alert-success');
        formMessage.classList.add('alert-danger');
        formMessage.textContent = 'Please enter a valid email address.';
        return;
      }

      if (!phoneRegex.test(phone)) {
        formMessage.classList.remove('d-none', 'alert-success');
        formMessage.classList.add('alert-danger');
        formMessage.textContent = 'Please enter a valid phone number.';
        return;
      }

      formMessage.classList.remove('d-none', 'alert-danger');
      formMessage.classList.add('alert-success');
      formMessage.textContent = 'Appointment booked! We will confirm soon.';
      bookingForm.reset();
    });
  }

  // Contact Form
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const message = document.getElementById('contact-message').value.trim();
      const formMessage = document.getElementById('contact-form-message');

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !message) {
        formMessage.classList.remove('d-none', 'alert-success');
        formMessage.classList.add('alert-danger');
        formMessage.textContent = 'Please fill out all fields.';
        return;
      }

      if (!emailRegex.test(email)) {
        formMessage.classList.remove('d-none', 'alert-success');
        formMessage.classList.add('alert-danger');
        formMessage.textContent = 'Please enter a valid email address.';
        return;
      }

      formMessage.classList.remove('d-none', 'alert-danger');
      formMessage.classList.add('alert-success');
      formMessage.textContent = 'Message sent! We will get back to you soon.';
      contactForm.reset();
    });
  }
});