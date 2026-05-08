let peso = document.getElementById('peso');
let altura = document.getElementById('altura');
let botao = document.getElementById('botao');
let resultado = document.getElementById('resultado')
let classificacao = " ";

botao.onclick = () => {
    let imc = Number(peso.value) / Number((altura.value) *(altura.value));
    if (imc <= 18.5){
        classificacao = "abaixo do peso"
    } else if (imc <= 24.9) {
        classificacao = "peso normal"
    } else if (imc <= 29.9) {
        classificacao = "sobrepeso"
    } else if (imc <= 34.9) {
        classificacao = "obesidade I"
    } else if (imc <= 39.9) {
        classificacao = "obesidade II"
    } else{
        classificacao = "obesidade III"
    }

    resultado.innerText = `Seu IMC é ${imc.toFixed(2)} \n ${classificacao}`
}
