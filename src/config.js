// Configuration file for the Sonahcala Hotel Booking Application
// This replaces the .env file

const config = {
  // API Configuration
  api: {
    base: 'http://localhost:5000',
    rooms: 'http://localhost:5000/rooms',
    bookings: 'http://localhost:5000/bookings'
  },

  // EmailJS Configuration
  emailjs: {
    serviceId: 'your_emailjs_service_id',
    guestTemplateId: 'your_guest_template_id',
    adminTemplateId: 'your_admin_template_id',
    publicKey: 'your_emailjs_public_key'
  }
};

export default config;