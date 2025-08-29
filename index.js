const USERS_DATA_API ='https://jsonplaceholder.typicode.com/users';
const USER_BY_ID_DATA_API = "https://jsonplaceholder.typicode.com/users/"; // Исправлено - убрал template literal



fetch(USERS_DATA_API)
  .then(response => response.json())
  .then(usersArray => { 
    console.log('Получены данные пользователей:');
    console.log(usersArray);
    
    // Получаем контейнер для карточек
    const usersContainer = document.getElementById('users');
    
    // Очищаем контейнер от примера
    usersContainer.innerHTML = '';
    
    // Создаем карточку для каждого пользователя
    usersArray.forEach(user => { //я просто не увидел что функция используется для usersArray
      const card = document.createElement('div');
      card.className = 'card';
      
      card.innerHTML = `
        <h3>${user.name}</h3>
        <p>${user.email}</p>
        <button id='extend-button-${user.id}'>Подробнее</button>
      `;
      
      usersContainer.appendChild(card);

      const extendButton = document.getElementById(`extend-button-${user.id}`);
      extendButton.addEventListener('click', () => {
        sessionStorage.setItem('user', JSON.stringify(user));
        window.location.href = 'user.html';
      });
    });
    
    console.log(`Создано ${usersArray.length} карточек пользователей`);
  })
  .catch(error => {
    console.error('Ошибка при получении данных:', error);
  });
  

