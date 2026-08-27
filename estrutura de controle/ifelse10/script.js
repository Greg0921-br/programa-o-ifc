let salario = +prompt("qual o salario atual do funcionario");
let novoSalario;

if (salario < 1500) {
  novoSalario = salario * 1.15;
} else if (salario>=1500 && salario<3000) {
    novoSalario = salario * 1.10
} else if (salario>=3000) {
    novoSalario = salario * 1.05
}

alert (novoSalario)
