function checkStringLength(text, maxLength) {
  return text.length <= maxLength;
}

function isPalindrome(text) {
  const normalizedText = text.replaceAll(' ', '').toLowerCase();
  let reversedText = '';

  for (let i = normalizedText.length - 1; i >= 0; i--) {
    reversedText += normalizedText[i];
  }
  return normalizedText === reversedText;
}

checkStringLength('проверяемая строка', 20);
checkStringLength('проверяемая строка', 18);
checkStringLength('проверяемая строка', 10);

isPalindrome('топот');
isPalindrome('ДовОд');
isPalindrome('Кекс');
isPalindrome('Лёша на полке клопа нашёл ');
