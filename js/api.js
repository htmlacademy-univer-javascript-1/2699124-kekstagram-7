const BASE_URL = 'https://32.javascript.htmlacademy.pro/kekstagram';

function getData() {
  return fetch(`${BASE_URL}/data`).then((response) => {
    if (!response.ok) {
      throw new Error(`Ошибка загрузки: ${response.status}`);
    }
    return response.json();
  });
}

function sendData(body) {
  return fetch(`${BASE_URL}/`, {
    method: 'POST',
    body: body,
  }).then((response) => {
    if (!response.ok) {
      throw new Error(`Ошибка отправки: ${response.status}`);
    }
    return response;
  });
}
export {getData, sendData};
