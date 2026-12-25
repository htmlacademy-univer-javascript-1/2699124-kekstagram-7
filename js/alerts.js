const ALERT_SHOW_TIME = 5000;
const successTemplate = document.querySelector('#success').content.querySelector('.success');
const errorTemplate = document.querySelector('#error').content.querySelector('.error');

function showLoadErrorAlert(message) {
  const alertElement = document.createElement('div');
  alertElement.classList.add('data-error');
  alertElement.style.position = 'fixed';
  alertElement.style.zIndex = '100';
  alertElement.style.left = '0';
  alertElement.style.top = '0';
  alertElement.style.right = '0';
  alertElement.style.padding = '12px 16px';
  alertElement.style.fontSize = '18px';
  alertElement.style.textAlign = 'center';
  alertElement.style.color = '#ffffff';
  alertElement.style.backgroundColor = '#ff4d4d';
  alertElement.textContent = message;

  document.body.append(alertElement);

  setTimeout(() => {
    alertElement.remove();
  }, ALERT_SHOW_TIME);
}

function showMessageModal(template, buttonSelector, blockSelector, onCloseCallback) {
  const modalElement = template.cloneNode(true);
  const innerBlock = modalElement.querySelector(blockSelector);
  const closeButton = modalElement.querySelector(buttonSelector);

  function closeModal() {
    modalElement.remove();
    document.removeEventListener('keydown', onDocumentKeydown);
    if (onCloseCallback) {
      onCloseCallback();
    }
  }

  function onDocumentKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      evt.stopPropagation();
      closeModal();
    }
  }

  function onModalClick(evt) {
    if (innerBlock && !innerBlock.contains(evt.target)) {
      closeModal();
    }
  }

  closeButton.addEventListener('click', closeModal);
  modalElement.addEventListener('click', onModalClick);
  document.addEventListener('keydown', onDocumentKeydown);
  document.body.append(modalElement);
}

function showSuccessMessage() {
  showMessageModal(successTemplate, '.success__button', '.success__inner');
}

function showErrorMessage(onErrorClose) {
  showMessageModal(errorTemplate, '.error__button', '.error__inner', onErrorClose);
}

export {showLoadErrorAlert, showSuccessMessage, showErrorMessage};
