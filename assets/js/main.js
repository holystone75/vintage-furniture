const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const navbar = document.getElementById('navbar');

if(mobileBtn) {
    mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// Sticky Header Effect on Scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar?.classList.add('shadow-lg');
        navbar?.classList.replace('py-4', 'py-2');
    } else {
        navbar?.classList.remove('shadow-lg');
        navbar?.classList.replace('py-2', 'py-4');
    }
});
