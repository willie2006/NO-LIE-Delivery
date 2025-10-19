document.getElementById('orderForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const location = document.getElementById('location').value;
  const product = document.getElementById('product').value;

  // Replace with your WhatsApp business number (with country code, no +)
  const businessNumber = "2310886746991"; // Example: 231770123456

  const message = `*TGIF Delivery Order*%0A
  👤 Name: ${name}%0A
  📞 Phone: ${phone}%0A
  📍 Location: ${location}%0A
  🛍️ Product: ${product}%0A
  %0A🔥 TGIF — Thank God It's Friday!`;

  const whatsappURL = `https://wa.me/${businessNumber}?text=${message}`;
  window.open(whatsappURL, '_blank');
});