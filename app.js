const IconEl = document.querySelector("#icon");
const Body = document.querySelector('body')
const HeartEl = document.querySelector('#heart')
IconEl.addEventListener(('click'),() => {
    Body.classList.toggle('dark');
});
HeartEl.addEventListener(('click'), () => {
    HeartEl.classList.toggle("heart")
});