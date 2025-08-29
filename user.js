document.addEventListener('DOMContentLoaded', function() {
    // Получаем данные пользователя из sessionStorage
    const userString = sessionStorage.getItem('user');
    const user = JSON.parse(userString);
    
    // Находим контейнер для отображения данных
    const userDetails = document.getElementById('user-details'); //название контейнера
    
    // Заполняем данными выбранного пользователя
    userDetails.innerHTML = `
        <h2>${user.name}</h2>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
        <p><strong>Phone:</strong> ${user.phone}</p>
        <p><strong>Website:</strong> <a href="http://${user.website}" target="_blank">${user.website}</a></p>
    `;
});

// Функция для кнопки "Назад"
function goBack() {
    window.location.href = 'index.html';
}
