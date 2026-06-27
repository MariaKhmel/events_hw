const ingredients = [
  'Potatoes',
  'Mushrooms',
  'Garlic',
  'Tomatos',
  'Herbs',
  'Condiments',
];

// Write a script that, for each element in the ingredients array:

// Will create a separate <li> element. Be sure to use the document.createElement() method.
// Will add the ingredient name as its text content.
// Will add the item class to the element.
// Then will insert all <li> to the ul#ingredients list in a single operation.

const ingredientsListEl = document.querySelector('#ingredients');

// function createListMarkUp(ingredients) {
//  return ingredients.map(el => `<li><p>${el}</p></li>`).join('');
// }

function createListMarkUp(ingredients) {
  return ingredients.map(el => {
    const li = document.createElement('li');
    const p = document.createElement('p');
    p.textContent = el;
    li.appendChild(p);
    return li;
 });
}

// const markup = createListMarkUp(ingredients);
// console.log(markup);
// ingredientsListEl.insertAdjacentHTML('beforeend', markup);
const items = createListMarkUp(ingredients);
ingredientsListEl.append(...items)