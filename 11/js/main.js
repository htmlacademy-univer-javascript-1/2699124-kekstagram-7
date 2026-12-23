import './form.js';
import {getData} from './api.js';
import {renderPictures} from './pictures.js';
import {openBigPicture} from './big-picture.js';
import {showLoadErrorAlert} from './alerts.js';
import {setUserFormSubmit} from './form.js';

getData()
  .then((photos) => {
    renderPictures(photos, openBigPicture);
  })
  .catch(() => {
    showLoadErrorAlert('Не удалось загрузить данные. Попробуйте обновить страницу');
  });

setUserFormSubmit();
