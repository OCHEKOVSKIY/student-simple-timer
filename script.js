const minutes = document.querySelector('#minutes');
const seconds = document.querySelector('#seconds');
const display = document.querySelector('#display');
const message = document.querySelector('#message');
let remaining = 60;
let interval = null;
let endTime = 0;
let started = false;

function showTime() {
  const min = Math.floor(remaining / 60);
  const sec = remaining % 60;
  display.textContent = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}
function readTime() {
  const min = Number(minutes.value);
  const sec = Number(seconds.value);
  if (!Number.isInteger(min) || !Number.isInteger(sec) || min < 0 || min > 999 || sec < 0 || sec > 59) return null;
  return min * 60 + sec;
}
function updateFromInputs() {
  if (interval || started) return;
  const value = readTime();
  if (value !== null) { remaining = value; showTime(); }
}
minutes.addEventListener('input', updateFromInputs);
seconds.addEventListener('input', updateFromInputs);
document.querySelector('#start').addEventListener('click', () => {
  if (interval) return;
  if (!started) remaining = readTime();
  if (remaining === null || remaining <= 0) { message.textContent = 'Введите время больше нуля. Секунды — от 0 до 59.'; return; }
  started = true;
  message.textContent = '';
  endTime = Date.now() + remaining * 1000;
  interval = setInterval(() => {
    remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
    showTime();
    if (remaining === 0) { clearInterval(interval); interval = null; started = false; message.textContent = 'Время вышло!'; }
  }, 200);
});
document.querySelector('#pause').addEventListener('click', () => {
  if (!interval) return;
  remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
  clearInterval(interval); interval = null; showTime();
});
document.querySelector('#reset').addEventListener('click', () => {
  clearInterval(interval); interval = null; started = false; message.textContent = '';
  remaining = readTime() ?? 0; showTime();
});
