const burger = document.querySelector('#burger')
const listButton = document.querySelector('#list-button')
burger.addEventListener('click', function(){
    burger.classList.toggle('open')
    listButton.classList.toggle('open')
}) 