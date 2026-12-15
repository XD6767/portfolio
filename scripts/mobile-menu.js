const burger = document.querySelector('#burger')
const listButton = document.querySelector('#list-button')
const fadeBlock = document.querySelector('#nav')
burger.addEventListener('click', function(){
    burger.classList.toggle('open')
    listButton.classList.toggle('open')
    fadeBlock.classList.toggle('open')
}) 