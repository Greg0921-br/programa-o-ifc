let tempo = +prompt("por quantas horas viajaram?")
let velocidade = +prompt("qual a média de velocidade o trajeto foi percorrido?")
let consumo = +prompt("quanto de gasolina o carro consome por km?")
let valorGasolina = +prompt("Qual o preço do combustivel?")

let distancia = tempo * velocidade
let consumoDaViagem = distancia / consumo
let gasto = consumoDaViagem * valorGasolina

alert (`o preço da viagem em reais será: R$ ${gasto}`)