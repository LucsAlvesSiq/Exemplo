//MENU HAMBURGUER
const btnMenu = document.querySelector('.btnMenu');
const menu = document.querySelector('.menu');

// Cria o overlay dinamicamente
// Verifica se já existe para não duplicar
let overlay = document.querySelector('.fundo');
if (!overlay) {
    overlay = document.createElement('div');
    overlay.classList.add('fundo');
    document.body.appendChild(overlay);
}

// Abrir/fechar menu
btnMenu.addEventListener('click', () => {
    menu.classList.toggle('active');
    overlay.classList.toggle('active');
});

// Fechar clicando fora
overlay.addEventListener('click', () => {
    menu.classList.remove('active');
    overlay.classList.remove('active');
});

const closeMenuBtn = document.querySelector('.closeMenu');

closeMenuBtn.addEventListener('click', () => {
    menu.classList.remove('active');
    overlay.classList.remove('active');
});


//MODAL E ALERT

//Função que ativa o modal
function ativarModal(id){
    document.getElementById(id).style.display = "flex";

    //Ativa a função de fechar no X do modal
    const closeMenuBtn = document.querySelector(`.${id}`);
    closeMenuBtn.addEventListener('click', () => {
        fechar(id)//Chama a função de fechar ao clicar no X
    });
}

//Função que ativa o alert
function ativarAlert(id){
    document.getElementById(id).style.display = "flex";
}

//Função que fecha o modal e o alert
function fechar(id){
    document.getElementById(id).style.display = "none";
}

// Carrossel de Imagens
const slides = document.querySelector('.slides');
const imagens = document.querySelectorAll('.slides img');
const btnEsq = document.querySelector('.esquerda');
const btnDir = document.querySelector('.direita');

let index = 0;

function mostrarSlide() {
    slides.style.transform = `translateX(${-index * 100}%)`;
}

btnDir.addEventListener('click', () => {
    index = (index + 1) % imagens.length;
    mostrarSlide();
});

btnEsq.addEventListener('click', () => {
    index = (index - 1 + imagens.length) % imagens.length;
    mostrarSlide();
});

setInterval(() => {
    index = (index + 1) % imagens.length;
    mostrarSlide();
}, 5000);