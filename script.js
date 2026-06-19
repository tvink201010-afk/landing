const modal = document.getElementById('modal');
const openBtn = document.getElementById('open-btn');
const closeBtn = document.getElementById('close-btn');
const form = document.getElementById('lead-form');

openBtn.addEventListener('click', () => {
    modal.classList.add('active');
});

closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Заявка принята! Скоро свяжемся с вами в WhatsApp.');
    modal.classList.remove('active');
    form.reset();
});