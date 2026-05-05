const btn = document.querySelector('#btn');
const eBtn = document.querySelector('#e_btn');
const textInput = document.querySelector('#text');
const rangeInput = document.querySelector('#range');
const square = document.querySelector('#square');
const circle = document.querySelector('#circle');
const rangeInputSpan = document.querySelector('#range-span');

rangeInputSpan.textContent = +rangeInput.value;

btn.addEventListener('click', () => {
  const textInputValue = textInput.value.trim();
  square.style.backgroundColor = textInputValue;
});

rangeInput.addEventListener('change', () => {
  rangeInputSpan.textContent = +rangeInput.value;
  circle.style.width = rangeInput.value + '%';
  circle.style.height = rangeInput.value + '%';
});

eBtn.style.display = 'none';
