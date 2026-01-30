const validarCPF = require('./src/cpf.js');

console.log('=== TESTES DE VALIDAÇÃO DE CPF ===\n');

// Testes com CPFs válidos
console.log('--- CPFs Válidos ---');
console.log(`CPF 111.444.777-35: ${validarCPF("111.444.777-35")}`);
console.log(`CPF 11144477735: ${validarCPF("11144477735")}`);

// Testes com CPFs inválidos
console.log('\n--- CPFs Inválidos ---');
console.log(`CPF 123.456.789-00: ${validarCPF("123.456.789-00")}`);
console.log(`CPF 12345678900: ${validarCPF("12345678900")}`);
console.log(`CPF 111.111.111-11: ${validarCPF("111.111.111-11")}`);
console.log(`CPF 000.000.000-00: ${validarCPF("000.000.000-00")}`);
console.log(`CPF 123.456.789: ${validarCPF("123.456.789")}`);
console.log(`CPF 12345: ${validarCPF("12345")}`);

// Testes com formatos diferentes
console.log('\n--- CPFs com Formatos Mistos ---');
console.log(`CPF 111.444.77735: ${validarCPF("111.444.77735")}`);
console.log(`CPF 11144477735-35: ${validarCPF("11144477735-35")}`);
console.log(`CPF 111-444-777-35: ${validarCPF("111-444-777-35")}`);
console.log(`CPF 111444.777.35: ${validarCPF("111444.777.35")}`);