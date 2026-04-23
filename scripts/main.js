const emailInput = document.querySelector('.email-input');
const notificationForm = document.querySelector('.notify-form');

function showError(inputElement, message) {
  const formGroup = inputElement.closest('.form-group');
  const errorTag = formGroup.querySelector('.error-tag');

  formGroup.classList.add('error');
  errorTag.textContent = message;
}

function removeError(inputElement) {
  const formGroup = inputElement.closest('.form-group');
  const errorTag = formGroup.querySelector('.error-tag');

  formGroup.classList.remove('error');
  errorTag.textContent = '';
}

function checkEmail() {
  const email = emailInput.value.trim();
  const regex = /^[A-Za-z\d_]+(\.[A-Za-z\d_]+)*@[A-Za-z\d]+(\.[A-Za-z\d]+)*\.[A-Za-z]{2,6}$/;

  if (!email) {
    showError(emailInput, 'Oops! Please enter an email')
  } else if (!regex.test(email)) {
    showError(emailInput, 'Oops! Please enter a valid email')
  } else {
    removeError(emailInput);
  }
}

notificationForm.addEventListener('submit', (e) => {
  e.preventDefault();

  checkEmail();

  if (document.querySelector('.form-group.error')) {
    return;
  }  
  else {
    notificationForm.reset();
  }
})