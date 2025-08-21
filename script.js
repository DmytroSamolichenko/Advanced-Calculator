// Buttons

let btn_1 = document.querySelector('.btn-1');
let btn_2 = document.querySelector('.btn-2');
let btn_3 = document.querySelector('.btn-3');
let btn_4 = document.querySelector('.btn-4');
let btn_5 = document.querySelector('.btn-5');
let btn_6 = document.querySelector('.btn-6');
let btn_7 = document.querySelector('.btn-7');
let btn_8 = document.querySelector('.btn-8');
let btn_9 = document.querySelector('.btn-9');
let btn_0 = document.querySelector('.btn-0');

// Event buttons

let btn_add = document.querySelector('.btn-add');
let btn_min = document.querySelector('.btn-min');
let btn_mul = document.querySelector('.btn-mul');
let btn_div = document.querySelector('.btn-div');
let btn_clear = document.querySelector('#clearAll');

// Text on monitor

let monitorText = document.querySelector('#text-monitor');

// buttons values

btn_1.addEventListener('click', function () {
  monitorText.textContent = 1;
})
btn_2.addEventListener('click', function () {
  monitorText.textContent = 2;
})
btn_3.addEventListener('click', function () {
  monitorText.textContent = 3;
})
btn_4.addEventListener('click', function () {
  monitorText.textContent = 4;
})
btn_5.addEventListener('click', function () {
  monitorText.textContent = 5;
})
btn_6.addEventListener('click', function () {
  monitorText.textContent = 6;
})
btn_7.addEventListener('click', function () {
  monitorText.textContent = 7;
})
btn_8.addEventListener('click', function () {
  monitorText.textContent = 8;
})
btn_9.addEventListener('click', function () {
  monitorText.textContent = 9;
})
btn_0.addEventListener('click', function () {
  monitorText.textContent = 0;
})


// Clear button

btn_clear.addEventListener('click', function () {
  monitorText.textContent = 0;
})
