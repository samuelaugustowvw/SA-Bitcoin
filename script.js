let menu = document.querySelector('#menu_btn');
let navbar = document.querySelector('.header .navbar');
let year = document.querySelector('.prices .price_toggler .year');
let month = document.querySelector('.prices .price_toggler .month');
let year_amount = document.querySelectorAll('.prices .price .year');
let month_amount = document.querySelectorAll('.prices .price .month');
let slides = document.querySelectorAll('.reviews .slide_container .slide');
let index = 0;

menu.onclick = () =>{
    menu.classList.toggle('fa-times');
    navbar.classList.toggle('active');
}
window.onscroll = () =>{
    menu.classList.remove('fa-times');
    navbar.classList.remove('active');
}

year.onclick = () =>{
    year.classList.add('active');
    month.classList.remove('active');
    year_amount.forEach(years =>{
        years.style.display = 'block';
    });
    month_amount.forEach(months =>{
        months.style.display = 'none';
    });
};
month.onclick = () =>{
    year.classList.remove('active');
    month.classList.add('active');
    year_amount.forEach(years =>{
        years.style.display = 'none';
    });
    month_amount.forEach(months =>{
        months.style.display = 'block';
    });
};

function next(){
    slides[index].classList.remove('active');
    index = (index+1)%slides.length;
    slides[index].classList.add('active');
}
function prev(){
    slides[index].classList.remove('active');
    index = (index-1+slides.length)%slides.length;
    slides[index].classList.add('active');
}

document.querySelectorAll('.faq .accordion_container .accordion').forEach(accordion=>{
    accordion.onclick = () =>{
        accordion.classList.toggle('active');
    }
})