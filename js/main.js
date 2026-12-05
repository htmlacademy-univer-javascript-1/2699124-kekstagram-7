import {getPhotos} from './data.js';
import {renderPictures} from './pictures.js';
import {openBigPicture} from './big-picture.js';

renderPictures(getPhotos(), openBigPicture);
