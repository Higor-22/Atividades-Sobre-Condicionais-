// 5.b) Com let dia = 5;, mostre o dia da semana (1 = Domingo, 2 = Segunda, ...).

let dia = 5;
let resp;

if (dia <= 0 || dia >= 8){
    resp = "digite um dia da semana válido"

}else{
    switch (dia){
        case 1:
            resp = "Domingo";
            break;
        case 2:
            resp = "Segunda";
            break;
        case 3:
            resp = "Terça";
            break;
        case 4:
            resp = "Quarta";
            break;
        case 5:
            resp = "Quinta";
            break;
        case 6:
            resp = "Sexta";
            break;
        case 7:
            resp = "Sabado";
            break;
    }
}
console.log(resp);