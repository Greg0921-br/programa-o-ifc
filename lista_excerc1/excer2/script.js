let valor = prompt("qual o valor pago?");
let valorProduto = prompt("qual o valor da compra");
let troco = valor - valorProduto;
if (valor < valorProduto) alert("pague imediatamente o valor correto");

if (valor > valorProduto) alert("o troco final é: R$" + troco.toFixed(2));
