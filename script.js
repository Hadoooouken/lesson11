const one = document.querySelector('.text__one');
const two = document.querySelector('.text__two');
const three = document.querySelector('.text__three');
const four = document.querySelector('.text__four');

const date = new Date();
const newYearDate = new Date('31 december 2026').getTime();
const day = date.getDay();
const time = date.getTime();

const timeRemaining = (newYearDate - time) / 1000;
const daysToNewYear = Math.floor(timeRemaining / 60 / 60 / 24);
const currentTime = date.toLocaleTimeString();
const currentHour = date.getHours();

const timeOfDay = ['утро', 'день', 'вечер', 'ночь'];
const weekDay = ['понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота', 'воскресенье'];

if (currentHour >= 0 && currentHour < 6) {
  one.textContent = `Доброй ${timeOfDay[3]}`;
} else if (currentHour >= 6 && currentHour < 12) {
  one.textContent = `Доброе ${timeOfDay[0]}`;
} else if (currentHour >= 12 && currentHour < 18) {
  one.textContent = `Добрый ${timeOfDay[1]}`;
} else {
  one.textContent = `Добрый ${timeOfDay[2]}`;
}

two.textContent = `Сегодня: ${weekDay[day]}`;

three.textContent = `Текущее время: ${currentTime}`;

four.textContent = `До нового года осталось ${daysToNewYear} дней`;
