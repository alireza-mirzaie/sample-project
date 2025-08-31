const services = [
  { title: "طراحی سایت", description: "طراحی وب‌سایت واکنش‌گرا و مدرن با کارت‌های جذاب" },
  { title: "پشتیبانی سایت", description: "رفع مشکل و به‌روزرسانی سایت با سرعت بالا" },
  { title: "سئو و بهینه‌سازی", description: "بهبود رتبه سایت در موتورهای جستجو با روش‌های حرفه‌ای" },
  { title: "فروشگاه آنلاین", description: "راه‌اندازی فروشگاه اینترنتی حرفه‌ای و مدرن" }
];

const grid = document.getElementById('services');
const modal = document.getElementById('modal');
const modalText = document.getElementById('modalText');

services.forEach(service => {
  const card = document.createElement('div');
  card.className = 'card';
  card.textContent = service.title;
  card.addEventListener('click', () => {
    modalText.textContent = service.description;
    modal.classList.add('show');
  });
  grid.appendChild(card);
});

function closeModal() {
  modal.classList.remove('show');
}