// 1
const categories = document.querySelector('#categories');
const categoryNames = ['Animals', 'Products', 'Technology']

console.log(`There are ${categories.children.length} categories in the list`);

for (let i = 0; i < categories.children.length; i++) {    
    console.log(`\nCategory: ${categoryNames[i]}`);
    console.log(`Number of elements: ${categories.children[i].children[0].children.length}`);
}

// 2
const list = document.querySelector('#ingredients');
let result = [];

const ingredients = [
 'Картопля',
 'Гриби',
 'Часник',
 'Помідори',
 'Зелень',
 'Приправи',
];

for (const el of ingredients) {
    const li_i = document.createElement('li');
    const text = document.createElement('p');
    text.textContent = el;
    li_i.appendChild(text);
    result.push(li_i);
}

list.append(...result);

// 3
const gallery = document.querySelector('#gallery');
let resultString = '';

const images = [
 {
  url:
   'https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
  alt: 'White and Black Long Fur Cat',
 },
 {
  url:
   'https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
  alt: 'Orange and White Koi Fish Near Yellow Koi Fish',
 },
 {
  url:
   'https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
  alt: 'Group of Horses Running',
 },
];

for (const {url, alt} of images) {
    resultString += `<li><img style='width: 100px' src='${url}' alt='${alt}'></li>`;
}

gallery.insertAdjacentHTML('beforeend', resultString);
gallery.style.display = 'flex';
gallery.style.listStyle = 'none';
gallery.style.gap = '10px';

// 4
const counter = document.querySelector('#counter');
const value = document.querySelector('#value');
let counterValue = parseInt(value.textContent);
const decrementButton = counter.children[0];
const incrementButton = counter.children[2];

function increment() {
    counterValue++;
    value.textContent = counterValue.toString();
}
function decrement() {
    counterValue--;
    value.textContent = counterValue.toString();
}

incrementButton.addEventListener('click', increment);
decrementButton.addEventListener('click', decrement);