//5.c) Defina let mes = 7; e mostre o mês correspondente (1 = Janeiro, ..., 12 = Dezembro).l
let mes = 12
let resp;

if (mes <= 0 || mes >= 13){
    resp = "Digite o mes correto"
}else{
    switch (mes){
        case 1:
            console.log("Janeiro")
            break;
        case 2:
            console.log("Fevereiro")
            break;
        case 3:
            console.log("Março")
            break;
        case 4:
            console.log("Abril")
            break;        
        case 5:
            console.log("Maio")
            break;
        case 6:
            console.log("Junho")
            break;
        case 7:
            console.log("Julho")
            break;
        case 8:
            console.log("Agosto")
            break;
        case 9:
            console.log("Setembro")
            break;
        case 10:
            console.log("Outubro")
            break;
        case 11:
            console.log("Novembro")
            break;
        case 12:
            console.log("Dezembro")
            break;
    }
}
console.log(resp);