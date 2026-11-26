const botao = document.getElementById("btn-palavra");
const btnReset = document.getElementById("btnReset");
const result = document.getElementById("icons");
const digitar = document.getElementById("digitar");
const btnTestar = document.getElementById("btnTestar");
const descartados = document.getElementById("descartados");
const tentativasHTML = document.getElementById("tentativas");
const status = document.getElementById("status");


let palavras = ["bolo", "manteiga", "ovo", "açucar", "leite", "fermento", "farinha", "python", "java", "html", "css", "github", "cookie", "computador", "geovanna", "coca", "maria"];


let tentativas = 6;
let escondidaP = "";
let letrasUsadas = [];
let letrasErradas = [];
let jogoAtivo = false;


botao.addEventListener("click", function() {
    let numero = Math.floor(Math.random() * palavras.length);


    escondidaP = palavras[numero].toUpperCase();
    tentativas = 6;
    letrasUsadas = [];
    letrasErradas = [];
    jogoAtivo = true;


    tentativasHTML.innerHTML = tentativas;
    descartados.innerHTML = "";
    status.innerHTML = "";
    digitar.value = "";


    result.innerHTML = "_ ".repeat(escondidaP.length);


    esconderBoneco();
});


function esconderBoneco() {
    let partes = ["cabeca", "corpo", "bracoE", "bracoD", "pernaE", "pernaD"];


    partes.forEach(function(parte) {
        document.getElementById(parte).style.display = "none";
    });
}


function testarLetra() {
        if (!jogoAtivo) {
        status.innerHTML = "Sortei antes!";
        return;
    }

    let letra = digitar.value.toUpperCase();


    if (letra === "" || letrasUsadas.includes(letra) || !/^[A-Z]$/.test(letra)) {
        digitar.value = "";
        return;
    }


    letrasUsadas.push(letra);


    if (escondidaP.includes(letra)) {
        let palavraExibida = "";


        for (let i = 0; i < escondidaP.length; i++) {
            if (escondidaP[i] === " " || letrasUsadas.includes(escondidaP[i])) {
                palavraExibida += escondidaP[i] + " ";
            } else {
                palavraExibida += "_ ";
            }
        }


        result.innerHTML = palavraExibida;


    } else {
        tentativas--;
        letrasErradas.push(letra);


        tentativasHTML.innerHTML = tentativas;
        descartados.innerHTML = letrasErradas.join(", ");


        desenharBoneco();
    }


    digitar.value = "";


    let ganhou = [...escondidaP].every(function(letra) {
        return letra === " " || letrasUsadas.includes(letra);
    });


    if (ganhou) {
        status.innerHTML = "Parabéns! Você acertou!";
        jogoAtivo = false;
    } else if (tentativas === 0) {
        status.innerHTML = "Que pena! A palavra era: " + escondidaP;
        jogoAtivo = false;
    }


    if (ganhou) {
    status.innerHTML = "Parabéns! Você acertou!";
    status.style.display = "block";
    jogoAtivo = false;


    } else if (tentativas === 0) {
    status.innerHTML = "Tentativas esgotadas. A palavra era: " + escondidaP;
    status.style.display = "block";
    jogoAtivo = false;
}
}


btnTestar.addEventListener("click", testarLetra);


function desenharBoneco() {
    let partes = [
        "cabeca",
        "corpo",
        "bracoE",
        "bracoD",
        "pernaE",
        "pernaD"
    ];


    let erros = 6 - tentativas;


    if (erros > 0) {
        document.getElementById(partes[erros - 1]).style.display = "block";
    }
}

function resetarJogo() {
    escondidaP = "";
    tentativas = 6;
    letrasUsadas = [];
    letrasErradas = [];
    jogoAtivo = false;

    tentativasHTML.innerHTML = "6";
    descartados.innerHTML = "";
    result.innerHTML = "";
    status.innerHTML = "";
    digitar.value = "";

    esconderBoneco();
}

btnReset.addEventListener("click", resetarJogo);