const trocarCalculadora = (tipo) => {

    document.getElementById('calc-imc').style.display = 'none';
    document.getElementById('calc-gorjeta').style.display = 'none';
    document.getElementById('calc-moeda').style.display = 'none';
    document.getElementById(`calc-${tipo}`).style.display = 'block';
}
const executarIMC = () => {
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);

   if (!isNaN(peso) && !isNaN(altura) && altura > 0) {
        const imc = peso / (altura ** 2);
        document.getElementById('resultado-imc').innerText = `Seu IMC é: ${imc.toFixed(2)}`;
    } else {
        document.getElementById('resultado-imc').innerText = "Altura inválida!";
    }
};

const calcularGorjeta = (valor) => valor * 0.10;
const executarGorjeta = () => {
    const conta = parseFloat(document.getElementById('conta').value);
    const total = calcularGorjeta(conta);
    document.getElementById('resultado-gorjeta').innerText = `Gorjeta (10%): R$ ${total.toFixed(2)}`;
}


const executarMoeda = () => {
    const converter = (real, dolar) => real / dolar;
    const real = parseFloat(document.getElementById('reais').value);
    const dolar = 5.23;

    if (isNaN(real) || real <= 0) {
        document.getElementById('resultado-moeda').innerText = `Por favor, digite um valor maior que zero!`;
    } else {
        const conversao = converter(real, dolar);
        document.getElementById('resultado-moeda').innerText = `o valor R$${real} convertido (cotação: ${dolar}) é igual a ${conversao.toFixed(2)}`;
    }
}