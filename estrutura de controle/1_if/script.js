let idade = 19;
if (idade == 19) {
  console.log("A idade é maior que 25");
}

if (idade == 25) {
  console.log("A idade é maior que 25");
}

let nome = "Mateus";
if(nome == "Mateus" && idade > 10) {
  console.log("Liberado!")
}

let passaporte = true; //verdadeiro//
if ((nome == "Mateus" && idade > 20) || passaporte == true);{  //|| =or ;  && =and ; != =not//
  console.log("Liberado 2");
}