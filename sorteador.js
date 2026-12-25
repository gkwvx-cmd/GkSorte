
const numeros = [];

while (numeros.length < 15) {
    const numero = Math.floor(Math.random() * 25) + 1;

    if (!numeros.includes(numero)) {
        numeros.push(numero);
    }
}

numeros.sort((a, b) => a - b);

console.log("\n================================");
console.log("       GkSorte");
console.log("================================");
console.log("\nNUMEROS SORTEADOS:\n");

numeros.forEach((n, i) => {
    console.log(`${String(i + 1).padStart(2, "0")} -> ${String(n).padStart(2, "0")}`);
});

console.log("\n================================");
console.log("TOTAL: " + numeros.length + " NUMEROS");
console.log("================================\n");
