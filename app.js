function getUserCoordinates() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation API is not supported by this browser.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        resolve({ latitude, longitude });
      },
      (error) => {
        reject(error);
      }
    );
  });
}

// Пример использования:
getUserCoordinates()
  .then(({ latitude, longitude }) => {
    console.log('Координаты пользователя:', latitude, longitude);
  })
  .catch((error) => {
    console.error('Ошибка при получении координат:', error.message || error);
  });
