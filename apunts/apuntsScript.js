// aparecen cuando haces scroll
const articles = document.querySelectorAll('article');
window.addEventListener('scroll', () => {
    articles.forEach(article => {
        const top = article.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;
        if(top < screenHeight - 100){  // cuando está casi visible
            article.classList.add('visible');
        }
    });
});

const logoImg = document.querySelector('.logo img');
window.addEventListener('scroll', () => {
    let scroll = window.scrollY;
    let scale = 1 - scroll / 1000; // se reduce poco a poco
    if(scale < 0.7) scale = 0.7; // límite mínimo
    logoImg.style.transform = `scale(${scale})`;
});