const form = document.getElementById('orderForm');
const result = document.getElementById('formResult');
const modalEl = document.getElementById('productModal');

if (modalEl) {
  modalEl.addEventListener('show.bs.modal', (event) => {
    const trigger = event.relatedTarget;
    if (!trigger) return;

    const title = trigger.dataset.title || 'รายละเอียดสินค้า';
    const price = trigger.dataset.price || '';
    const desc = trigger.dataset.desc || '';
    const imgSrc = trigger.dataset.img || '';
    const imgAlt = trigger.dataset.imgAlt || title;

    modalEl.querySelector('#productModalLabel').textContent = title;
    modalEl.querySelector('#productModalPrice').textContent = price;
    modalEl.querySelector('#productModalDesc').textContent = desc;

    const modalImg = modalEl.querySelector('#productModalImg');
    if (imgSrc) {
      modalImg.src = imgSrc;
      modalImg.alt = imgAlt;
    }
  });
}

if (form && result) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    result.textContent = '';

    if (form.checkValidity()) {
      result.textContent = 'ได้รับคำสั่งซื้อแล้ว (ตัวอย่าง)';
      form.reset();
      form.classList.remove('was-validated');
    } else {
      form.classList.add('was-validated');
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) firstInvalid.focus();
    }
  });
}