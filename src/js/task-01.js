// Write a script that:

// Will count and display in the console the number of categories in ul#categories, that is, li.item elements.
// For each li.item element in the ul#categories list, will find and display in the console the element header text (<h2> tag) and the number of elements in the category (all nested <li>).
// As a result, the following messages will be displayed in the console.

// Number of categories: 3

// Category: Animals
// Elements: 4

// Category: Products
// Elements: 3

// Category: Technologies
// Elements: 5

const items = document.querySelectorAll('li.item');
console.log(`number of categories ${items.length}`);

items.forEach(item => {
    const h2 = document.querySelector('h2').textContent;
    const elements = document.querySelectorAll('li');
    console.log(h2);
    console.log(`number of elements : ${elements.length}`);
});