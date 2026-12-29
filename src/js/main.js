const menuBtn = document.querySelector(".mobile-menu");
const mobileNav = document.querySelector('.mobile-nav')


function handleMobileNav() {
    mobileNav.classList.toggle('active')
    
}

menuBtn.addEventListener('click', handleMobileNav)