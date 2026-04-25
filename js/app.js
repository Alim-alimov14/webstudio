const menu = document.querySelector('.header__nav');
const toggle = document.querySelector('.header__toggle');

toggle.addEventListener('click', () => {
menu.classList.toggle('active');
});

const header = document.querySelector('.header')


window.addEventListener('scroll', () => {
    if(window.scrollY > 1){
        header.classList.add('active');
    }else{
        header.classList.remove('active');
    }
})