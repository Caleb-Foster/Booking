const API_URL = "https://script.google.com/macros/s/AKfycbzvd7vwEMHn_CJVHvzgyGtTwDResGQnL5VsCErVV3pQrqz85dOUdJy5Kg77xYOhE9NOKA/exec";

document.addEventListener("DOMContentLoaded", () => {
  // Setup flatpickr
  fetch(API_URL)
    .then(res => res.json())
    .then(bookedDates => {
      flatpickr("#datePicker", {
        dateFormat: "Y-m-d",
        disable: Object.keys(bookedDates).filter(date => bookedDates[date] >= 2) // Disable fully booked dates
      });
    });
});

document.getElementById("bookingForm").addEventListener("submit", e => {
  e.preventDefault();

  const formData = {
    firstName: e.target.firstName.value,
    lastName: e.target.lastName.value,
    date: e.target.date.value,
    timeSlot: e.target.timeSlot.value
  };

  fetch(API_URL, {
    method: "POST",
    body: JSON.stringify(formData)
  }).then(() => {
    document.getElementById("message").textContent = "Booking successful!";
    e.target.reset();
  });
});
