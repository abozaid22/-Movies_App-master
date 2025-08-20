
const nav = document.querySelector("nav");
const navLinks = document.querySelectorAll('.nav-link');
const navbarCollapse = document.getElementById('navbarSupportedContent');

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navbarCollapse.classList.remove('show'); 
  });
});

window.addEventListener('scroll', () => {
    nav.classList.toggle("shadow" , window.scrollY > 0);
});
if (window.scrollY > 0) {
  nav.classList.add("shadow");
}
