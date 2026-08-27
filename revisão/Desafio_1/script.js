// Entrada de dados
let areaTotal = parseFloat(
  prompt("Digite a área total a ser pintada (em metros quadrados):"),
);
let rendimento = parseFloat(
  prompt("Digite o rendimento da tinta (em metros quadrados por litro):"),
);
let precoLata = parseFloat(
  prompt("Digite o preço de uma lata de tinta (em reais):"),
);
let quantidadeDehoras = parseFloat(
  prompt("Digite a quantidade de horas para a execução do serviço:"),
);
let quantidadeDePintores = parseFloat(
  prompt("Digite a quantidade de pintores disponíveis:"),
);
let valorHoraPintor = parseFloat(
  prompt("Digite o valor da hora de trabalho de um pintor (em reais):"),
);
let valorReservado = parseFloat(
  prompt("Digite o valor maáximo pela família para o serviço (em reais):"),
);

// processamento e regras do negócio

let consumoDeTinta = Math.ceil(areaTotal / rendimento);
let gastoTotalDeTinta = consumoDeTinta * precoLata;

let horasTrabalhadas = quantidadeDePintores * quantidadeDehoras;
let custoTotalDosPintores = horasTrabalhadas * valorHoraPintor;

let custoTotal = custoTotalDosPintores + consumoTotalDeTinta;
let pagamentoAvista = custoTotal * 0.95;
let parcelas;
let sobradoValorReservado;
let avisoDeorçamento;

if (custoTotal <= valorReservado) {
  pagamentoAvista;
} else if (custoTotal >= valorReservado * 1.5) {
  parcelas = custoTotal / 4;
  avisoDeorçamento = alert("você estourou seu limite em 50% ou mais");
} else if (custoTotal >= valorReservado * 1.3) {
  parcelas = custoTotal / 3;
  avisoDeorçamento = alert("você estourou seu limite entre 30% e 49,99%");
} else if (custoTotal >= valorReservado) {
  parcelas = custoTotal / 2;
  avisoDeorçamento = alert("você estourou seu limite entre 1% e 29,99%");
}

//saída de dados

alert(
  `o gasto de tinta total é de ${gastoDeTinta.toFixed(2)} \n\nE a quantidade de latas usadas foram de  ${consumoDeTinta} \n\nE o custo da mão de obra é de ${custoTotalDosPintores}, o custo total da pintura foi de ${custoTotal}, o valor a ser pago será de $`,
);
