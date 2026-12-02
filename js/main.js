const PHOTO_COUNT = 25;
const MIN_LIKES = 15;
const MAX_LIKES = 200;
const MIN_COMMENTS = 0;
const MAX_COMMENTS = 30;
const AVATAR_COUNT = 6;

const DESCRIPTIONS = [
  'Солнечный день у моря',
  'Утренний кофе перед работой',
  'Прогулка по вечернему городу',
  'Неожиданный кадр из поездки',
  'Немного эстетики и хорошего настроения',
];

const MESSAGES = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографии, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!',
];

const NAMES = [
  'Артём',
  'Мария',
  'Иван',
  'Дарья',
  'Никита',
  'София',
  'Максим',
  'Алина',
];

const getRandomInteger = (min, max) => {
  const lower = Math.ceil(Math.min(min, max));
  const upper = Math.floor(Math.max(min, max));
  return Math.floor(Math.random() * (upper - lower + 1) + lower);
};

const getRandomArrayElement = (items) => items[getRandomInteger(0, items.length - 1)];

let commentIdCounter = 1;

const createComment = () => {
  const sentenceCount = getRandomInteger(1, 2);
  const selectedMessages = [];

  for (let i = 0; i < sentenceCount; i++) {
    selectedMessages.push(getRandomArrayElement(MESSAGES));
  }

  const comment = {
    id: commentIdCounter,
    avatar: `img/avatar-${getRandomInteger(1, AVATAR_COUNT)}.svg`,
    message: selectedMessages.join(' '),
    name: getRandomArrayElement(NAMES),
  };

  commentIdCounter += 1;
  return comment;
};

const createPhoto = (index) => {
  const photoId = index + 1;
  const commentsCount = getRandomInteger(MIN_COMMENTS, MAX_COMMENTS);
  const comments = [];

  for (let i = 0; i < commentsCount; i++) {
    comments.push(createComment());
  }

  return {
    id: photoId,
    url: `photos/${photoId}.jpg`,
    description: getRandomArrayElement(DESCRIPTIONS),
    likes: getRandomInteger(MIN_LIKES, MAX_LIKES),
    comments,
  };
};

const getPhotos = () => {
  const photos = [];

  for (let i = 0; i < PHOTO_COUNT; i++) {
    photos.push(createPhoto(i));
  }

  return photos;
};

getPhotos();
