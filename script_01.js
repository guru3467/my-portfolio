document.addEventListener('DOMContentLoaded', () => {
  console.log('Portfolio page loaded with dark theme and yellow highlights.');

  const hireForm = document.getElementById('hireForm');
  hireForm.addEventListener('submit', (e) => {
    const terms = document.getElementById('terms');
    if (!terms.checked) {
      alert('Please agree to the Terms & Conditions before submitting.');
      e.preventDefault();
    } else {
      alert('Thank you for submitting your request! I will get back to you soon.');
    }
  });
});
