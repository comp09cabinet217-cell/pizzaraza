// Функція перемикання сторінок
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

// Обробка реєстрації
const regForm = document.getElementById('regForm');
const userTableBody = document.querySelector('#userTable tbody');

regForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('userName').value;
    const email = document.getElementById('userEmail').value;

    // Створення рядка таблиці
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${name}</td>
        <td>${email}</td>
        <td><button class="btn-delete" onclick="deleteUser(this)">Скасувати</button></td>
    `;

    userTableBody.appendChild(row);

    // Очищення форми та перехід до таблиці
    regForm.reset();
    alert('Дякуємо за реєстрацію!');
    showPage('admin');
});

// Функція видалення (скасування реєстрації)
function deleteUser(button) {
    if (confirm('Ви впевнені, що хочете скасувати реєстрацію?')) {
        const row = button.closest('tr');
        row.remove();
    }
}