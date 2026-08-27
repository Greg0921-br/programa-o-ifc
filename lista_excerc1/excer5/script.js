const pedreiro = 20;
const pintor = 16;

let horasUtilPedreiro = +prompt(
  "quantas horas foram utilizadas pelo pedreiro?",
);
let totalDoPedreiro = `o total do serviço do pedreiro é ${pedreiro * horasUtilPedreiro}`;
alert(totalDoPedreiro);

let horasUtilPintor = +prompt("quantas horas foram utilizadas pelo pintor?");
let totalDoPintor = `o total do serviço do pintor é ${pintor * horasUtilPintor}`
alert(totalDoPintor)

let custoTotal = totalDoPedreiro + totalDoPintor;

let valorFinal = +alert(`o preço total é ${custoTotal}`);
