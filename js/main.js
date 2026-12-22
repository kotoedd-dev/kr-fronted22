document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  document.querySelectorAll('[data-page-link]').forEach((link) => {
    if (link.dataset.pageLink === page) link.classList.add('active');
  });

  const productField = document.querySelector('#selectedProduct');
  document.querySelectorAll('[data-product]').forEach((button) => {
    button.addEventListener('click', () => {
      if (productField) productField.value = button.dataset.product;
      const label = document.querySelector('#selectedProductLabel');
      if (label) label.textContent = button.dataset.product;
    });
  });

  document.querySelectorAll('form[data-demo-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        return;
      }
      const success = form.closest('main')?.querySelector('[data-success]') || document.querySelector('[data-success]');
      if (success) success.classList.remove('d-none');
      form.reset();
      form.classList.remove('was-validated');
    });
  });
});
