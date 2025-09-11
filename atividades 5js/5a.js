//5.a) Defina let cor = "azul"; e mostre "Cor quente" caso a cor for vermelho, "Cor fria" caso a cor for azul,ou "Cor neutra"caso a corfor marrom.

let cor = "azul";

if (cor != "Azul" && cor != "vermelho" && cor != "Marrom") {
    console.log("Cor INvalida")
} else {
    switch (cor) {
        case "Vermelho":
            console.log("Cor Quente");
            break;
        case "Azul":
            console.log("Cor Fria");
            break;
        case "Marrom":
            console.log("Cor Neutra");
            break;
    }
}            