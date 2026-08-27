let caixa = +prompt("qual é a quantidade de dinheiro no caixa da sua empresa?");
let produtos = +prompt("quantos  produtos serão compradados?");
let valorProdutos = +prompt("qual o valor desses itens?");

let formaDePagamento 
let parcela
let totalCompra = produtos * valorProdutos;
let oitenta = caixa * 0.8;

if (totalCompra > oitenta) {
    totalParcelado = totalCompra + (totalCompra * 0.10) 
    parcela = totalParcelado / 3
     formaDePagamento = ("a prazo 3x")
} 
else {
    totalPago = totalCompra - (totalCompra * 0.05)
     formaDePagamento = ("a vista")
}

alert (totalParcelado)
alert (formaDePagamento)