// REVEAL ANIMATION

const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if(entry.isIntersecting){
      entry.target.classList.add('active');
    }

  });

},{
  threshold:0.15
});

reveals.forEach(el => observer.observe(el));


// CUSTOM CURSOR

const cursor = document.querySelector('.cursor');

window.addEventListener('mousemove', (e) => {

  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';

});


// PARALLAX HERO IMAGE

const heroImage = document.querySelector('.hero-image');

window.addEventListener('mousemove', (e) => {

  const x = (window.innerWidth / 2 - e.pageX) / 90;
  const y = (window.innerHeight / 2 - e.pageY) / 90;

  heroImage.style.transform = `translate(${x}px, ${y}px)`;

});


// NAV BACKGROUND ON SCROLL

const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {

  if(window.scrollY > 50){

    nav.style.background = 'rgba(28,28,28,.85)';
    nav.style.backdropFilter = 'blur(10px)';

  } else {

    nav.style.background = 'transparent';
    nav.style.backdropFilter = 'blur(0px)';

  }

});