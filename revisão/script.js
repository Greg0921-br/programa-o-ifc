// Entrada de dados (Permanecem iguais)
let areaTotal = parseFloat(prompt("Área total (m²):"));
let rendimento = parseFloat(prompt("Rendimento (m²/litro):"));
let precoLata = parseFloat(prompt("Preço da lata (R$):"));
let quantidadeDehoras = parseFloat(prompt("Horas de serviço:"));
let quantidadeDePintores = parseFloat(prompt("Quantidade de pintores:"));
let valorHoraPintor = parseFloat(prompt("Valor da hora do pintor (R$):"));
let valorReservado = parseFloat(prompt("Valor máximo reservado (R$):"));

// --- Processamento ---

// 1. Corrigido: Consumo em latas e gasto em dinheiro
let latasNecessarias = Math.ceil(areaTotal / rendimento); 
let gastoTotalDeTinta = latasNecessarias * precoLata;

let horasTrabalhadas = quantidadeDePintores * quantidadeDehoras;
let custoTotalDosPintores = horasTrabalhadas * valorHoraPintor;

// 2. Corrigido: Nome da variável de tinta era 'consumoTotalDeTinta' no seu original
let custoTotal = custoTotalDosPintores + gastoTotalDeTinta;

// 3. Lógica de pagamento e avisos
let infoPagamento = "";

if (custoTotal <= valorReservado) {
    let pagamentoAvista = custoTotal * 0.95;
    infoPagamento = `Dentro do orçamento! \nÀ vista com 5% desc: R$ ${pagamentoAvista.toFixed(2)}`;
} else {
    let parcelas = 0;
    let numParcelas = 0;
    
    if (custoTotal >= valorReservado * 1.5) {
        numParcelas = 4;
        alert("ALERTA: Você estourou seu limite em 50% ou mais!");
    } else if (custoTotal >= valorReservado * 1.3) {
        numParcelas = 3;
        alert("CUIDADO: Você estourou seu limite entre 30% e 49,99%");
    } else {
        numParcelas = 2;
        alert("ATENÇÃO: Você estourou seu limite entre 1% e 29,99%");
    }
    
    parcelas = custoTotal / numParcelas;
    infoPagamento = `Valor parcelado em ${numParcelas}x de R$ ${parcelas.toFixed(2)}`;
}

// --- Saída de dados corrigida ---
alert(
  `Resumo do Orçamento:\n\n` +
  `• Gasto total de tinta: R$ ${gastoTotalDeTinta.toFixed(2)}\n` +
  `• Quantidade de latas: ${latasNecessarias}\n` +
  `• Mão de obra: R$ ${custoTotalDosPintores.toFixed(2)}\n` +
  `• Custo TOTAL: R$ ${custoTotal.toFixed(2)}\n\n` +
  `${infoPagamento}`
);
