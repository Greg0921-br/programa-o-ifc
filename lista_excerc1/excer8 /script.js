let desconto = +prompt("qual a porcentagem de desconto dada ao cliente?")
let preco = +prompt("qual foi o valor do produto?")

let resultado = preco - (preco * (desconto/100) )

alert(`o preço da compra é: ${resultado}`)  