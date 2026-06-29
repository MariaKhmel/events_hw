// Write a script that, when typing in the input#name-input input (input event),
// substitutes its current value into span#name-output. If the input is empty,
//  the span should display the "Anonymous" string.

// <input type="text" id="name-input" placeholder="Please enter your name" />
// <h1>Hello, <span id="name-output">Anonymous</span>!</h1>

const refs = {
    input: document.querySelector('#name-input'),
    span:document.querySelector('#name-output'),
}

refs.input.addEventListener('input', onInputChange);

function onInputChange(e) {
    let value = e.target.value;
   refs.span.textContent= value ? value : 'Anonymous';
    }
  
