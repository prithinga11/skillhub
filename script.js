// script.js — smooth scroll, mobile nav toggle, simple reveal animations, form validation
document.addEventListener('DOMContentLoaded', function () {
  // set copyright year
  const y = new Date().getFullYear();
  document.getElementById('year').textContent = y;

  // smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(!href || href === '#') return;
      const target = document.querySelector(href);
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
        // close mobile nav if open
        if(document.getElementById('nav').classList.contains('open')){
          document.getElementById('nav').classList.remove('open');
        }
      }
    });
  });

  // mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  navToggle.addEventListener('click', ()=> {
    nav.classList.toggle('open');
  });

  // reveal on scroll (IntersectionObserver)
  const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(entry => {
      if(entry.isIntersecting) entry.target.classList.add('show');
    });
  }, {threshold: 0.12});
  reveals.forEach(r => obs.observe(r));

  // simple form validation & fake submit
  const form = document.getElementById('contactForm');
  const msg = document.getElementById('formMsg');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    msg.textContent = '';
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    if(name.length < 2){
      msg.textContent = 'Please enter your name.';
      return;
    }
    const emailPattern = /\S+@\S+\.\S+/;
    if(!emailPattern.test(email)){
      msg.textContent = 'Enter a valid email address.';
      return;
    }

    msg.textContent = 'Thanks — we received your message!';
    form.reset();
    setTimeout(()=> msg.textContent = '', 4200);
  });
});
