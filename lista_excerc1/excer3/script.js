let precoQuilo = parseFloat(prompt("Digite o valor do quilo"))
let comnsumido = parseFloat(prompt("digite a quantidade consumidada"))

let valorFinal = precoQuilo * comnsumido 

alert("valor a pagar: R$ " + valorFinal.toFixed(2))