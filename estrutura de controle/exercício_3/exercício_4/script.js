let idade = prompt("Informe sua idade");
let cnh = prompt("Vc tem cnh?(sim/não)");

if (idade >= 18 && cnh === "não"){
    console.log("Você n tem CNH");
}
else if (idade >= 18 && cnh === "sim"){
    console.log("Vc pode dirigir");
}
else{
    console.log("Vc n pode dirigir pois n tem +18");
}