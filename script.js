document.querySelector('.hamburger').addEventListener('click', function() {
    document.querySelector('.mobile-menu').classList.toggle('active');
});

document.querySelector('.close-icon').addEventListener('click', function() {
    document.querySelector('.mobile-menu').classList.remove('active');
});
