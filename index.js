var setaDireita = document.getElementById("seta-direita");
var setaEsquerda = document.getElementById("seta-esquerda");
var Leonardo = document.getElementById("Leonardo");
var Samanta = document.getElementById("Samanta");
var Bruna = document.getElementById("Bruna");

function RolarParaDireita() {
    Leonardo.style ="display:none";
    Bruna.style ="display:flex";
    setaEsquerda.style ="display:flex; margin-top: 55px;";
    setaDireita.style ="display:none";
}

function RolarParaEsquerda() {
    Leonardo.style ="display:flex";
    Bruna.style ="display:none";
    setaEsquerda.style ="display:none";
    setaDireita.style ="display:flex; margin-top: 55px;";
}


