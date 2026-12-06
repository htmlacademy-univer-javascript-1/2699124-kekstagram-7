const EFFECTS = {
  none: {
    range: { min: 0, max: 100 },
    start: 100,
    step: 1,
    formatStyle: () => 'none',
    formatValue: () => '',
  },
  chrome: {
    range: { min: 0, max: 1 },
    start: 1,
    step: 0.1,
    formatStyle: (value) => `grayscale(${value})`,
    formatValue: (value) => value,
  },
  sepia: {
    range: { min: 0, max: 1 },
    start: 1,
    step: 0.1,
    formatStyle: (value) => `sepia(${value})`,
    formatValue: (value) => value,
  },
  marvin: {
    range: { min: 0, max: 100 },
    start: 100,
    step: 1,
    formatStyle: (value) => `invert(${value}%)`,
    formatValue: (value) => `${value}%`,
  },
  phobos: {
    range: { min: 0, max: 3 },
    start: 3,
    step: 0.1,
    formatStyle: (value) => `blur(${value}px)`,
    formatValue: (value) => `${value}px`,
  },
  heat: {
    range: { min: 1, max: 3 },
    start: 3,
    step: 0.1,
    formatStyle: (value) => `brightness(${value})`,
    formatValue: (value) => value,
  },
};

const effectLevelContainer = document.querySelector('.img-upload__effect-level');
const effectLevelSlider = document.querySelector('.effect-level__slider');
const effectLevelValue = document.querySelector('.effect-level__value');
const imagePreview = document.querySelector('.img-upload__preview img');
const effectsList = document.querySelector('.effects__list');
const defaultEffectInput = document.querySelector('#effect-none');

let currentEffect = 'none';

noUiSlider.create(effectLevelSlider, {
  range: EFFECTS.none.range,
  start: EFFECTS.none.start,
  step: EFFECTS.none.step,
  connect: 'lower',
});

const hideSlider = () => {
  effectLevelContainer.classList.add('hidden');
  effectLevelValue.value = '';
  imagePreview.style.filter = 'none';
};

const showSlider = () => {
  effectLevelContainer.classList.remove('hidden');
};

const applyEffectStyle = (rawValue) => {
  const numericValue = Number(rawValue);
  const config = EFFECTS[currentEffect];

  if (currentEffect === 'none') {
    hideSlider();
    return;
  }

  showSlider();
  effectLevelValue.value = config.formatValue(numericValue);
  imagePreview.style.filter = config.formatStyle(numericValue);
};

effectLevelSlider.noUiSlider.on('update', (values) => {
  applyEffectStyle(values[0]);
});

const onEffectsChange = (evt) => {
  const targetRadio = evt.target.closest('.effects__radio');
  if (!targetRadio) {
    return;
  }

  currentEffect = targetRadio.value;
  const config = EFFECTS[currentEffect];

  effectLevelSlider.noUiSlider.updateOptions({
    range: config.range,
    start: config.start,
    step: config.step,
  });

  applyEffectStyle(config.start);
};

const resetEffects = () => {
  currentEffect = 'none';
  defaultEffectInput.checked = true;
  const config = EFFECTS.none;

  effectLevelSlider.noUiSlider.updateOptions({
    range: config.range,
    start: config.start,
    step: config.step,
  });

  hideSlider();
};

effectsList.addEventListener('change', onEffectsChange);
hideSlider();

export {resetEffects};
