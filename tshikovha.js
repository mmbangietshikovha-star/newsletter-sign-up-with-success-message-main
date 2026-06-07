const signupCard     = document.getElementById('signupCard');
const successCard    = document.getElementById('successCard');
const emailInput     = document.getElementById('email');
const emailError     = document.getElementById('emailError');
const confirmedEmail = document.getElementById('confirmedEmail');
const subscribeBtn   = document.getElementById('subscribeBtn');
const dismissBtn     = document.getElementById('dismissBtn');

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function showError() {
  emailInput.classList.add('error');
  emailError.classList.add('visible');
}

function clearError() {
  emailInput.classList.remove('error');
  emailError.classList.remove('visible');
}

subscribeBtn.addEventListener('click', () => {
  const value = emailInput.value.trim();
  if (!value || !isValidEmail(value)) {
    showError();
    return;
  }
  clearError();
  confirmedEmail.textContent = value;
  signupCard.style.display = 'none';
  successCard.classList.add('visible');
});

emailInput.addEventListener('input', () => {
  if (emailInput.classList.contains('error')) clearError();
});

dismissBtn.addEventListener('click', () => {
  successCard.classList.remove('visible');
  signupCard.style.display = '';
  emailInput.value = '';
});