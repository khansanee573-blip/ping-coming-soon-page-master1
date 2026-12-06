document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.notify-form');
  const inputWrapper = document.querySelector('.input-wrapper');
  const emailInput = document.querySelector('#email');

  if (!form || !inputWrapper || !emailInput) return;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function validateEmail() {
    const value = emailInput.value.trim();
    const isValid = emailPattern.test(value);

    if (!isValid) {
      inputWrapper.classList.add('invalid');
      emailInput.setAttribute('aria-invalid', 'true');
      return false;
    }

    inputWrapper.classList.remove('invalid');
    emailInput.removeAttribute('aria-invalid');
    return true;
  }

  emailInput.addEventListener('input', () => {
    if (inputWrapper.classList.contains('invalid')) {
      validateEmail();
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (validateEmail()) {
      showToast(`Thanks! We'll notify ${emailInput.value.trim()} when we launch.`);
      form.reset();
    }
  });

  function showToast(message) {
    const existing = document.querySelector('.ping-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'ping-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.textContent = message;

    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      maxWidth: 'calc(100vw - 40px)',
      backgroundColor: 'hsl(223, 87%, 63%)',
      color: '#ffffff',
      padding: '12px 18px',
      borderRadius: '8px',
      fontSize: '0.85rem',
      fontWeight: '600',
      boxShadow: '0 10px 24px rgba(76, 123, 243, 0.3)',
      zIndex: '999',
      transition: 'opacity 0.25s ease',
    });

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 250);
    }, 3200);
  }
});