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

let output = '';
let newValues = '';

btn_1.addEventListener('click', function () {
  monitorText.textContent = 1;
  newValues = newValues + '1';
  addingValues(newValues);

  return newValues;
});
btn_2.addEventListener('click', function () {
  monitorText.textContent = 2;
  newValues = newValues + '2';
  addingValues(newValues);
  return newValues;
});
btn_3.addEventListener('click', function () {
  monitorText.textContent = 3;
  newValues = newValues + '3';
  addingValues(newValues);
  return newValues;
});
btn_4.addEventListener('click', function () {
  monitorText.textContent = 4;
  newValues = newValues + '4';
  addingValues(newValues);
  return newValues;
});
btn_5.addEventListener('click', function () {
  monitorText.textContent = 5;
  newValues = newValues + '5';
  addingValues(newValues);
  return newValues;
});
btn_6.addEventListener('click', function () {
  monitorText.textContent = 6;
  newValues = newValues + '6';
  addingValues(newValues);
  return newValues;
});
btn_7.addEventListener('click', function () {
  monitorText.textContent = 7;
  newValues = newValues + '7';
  addingValues(newValues);
  return newValues;
});
btn_8.addEventListener('click', function () {
  monitorText.textContent = 8;
  newValues = newValues + '8';
  addingValues(newValues);
  return newValues;
});
btn_9.addEventListener('click', function () {
  monitorText.textContent = 9;
  newValues = newValues + '9';
  addingValues(newValues);
  return newValues;
});
btn_0.addEventListener('click', function () {
  monitorText.textContent = 0
  newValues = newValues + '0';
  addingValues(newValues);
  return newValues;
});


// Clear button

btn_clear.addEventListener('click', function () {
  monitorText.textContent = 0;
  newValues = '';
  output = '';
  return newValues;
});


// Event buttons
  btn_add.addEventListener('click', addNumbers());

// Buttons functions

function addingValues(newValues) {

  output = newValues
  
  monitorText.textContent = newValues;
}

function addNumbers() {
  newValues = '';
  addingValues(newValues7);
  let addNumbers = Number(output) + Number(newValues);
  monitorText.textContent = addNumbers;
};
