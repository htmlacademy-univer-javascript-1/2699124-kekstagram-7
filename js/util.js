const getRandomInteger = (min, max) => {
  const lower = Math.ceil(Math.min(min, max));
  const upper = Math.floor(Math.max(min, max));
  return Math.floor(Math.random() * (upper - lower + 1) + lower);
};

const getRandomArrayElement = (items) => items[getRandomInteger(0, items.length - 1)];

export { getRandomInteger, getRandomArrayElement };
