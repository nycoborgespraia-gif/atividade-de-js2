let numero = parseInt(prompt("Digite um número inteiro positivo:"));

let soma = 0;

for (let i = 1; i <= numero; i++) {
    soma = soma + i;
}

console.log("A soma total é: " + soma);