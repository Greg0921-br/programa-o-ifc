let vel = parsefloat(prompt("Informe a velocidade do veículo em km/h"));

if (vel <= 80){
    console.log("Vc não foi multado");
}
else {
    console.log("Sinto muito mas vc tomou uma multa");
}