// 4.b) Com let idade = 17;, defina let status = "Adulto" ou "Menor".

let idade = 2658;
if (idade < 0 || idade > 125) {
    console.log("Digite uma idade válida")

} else {
    let status = idade >= 18 ? "Maior de idade" : "Menor"
    console.log(status)
}