function validateCPF(cpf) {
    // Remove pontuação
    const cleanCPF = cpf.replace(/\D/g, '');

    // Valida se tem 11 dígitos
    if (cleanCPF.length !== 11) {
        return false;
    }

    // Valida se todos os dígitos são iguais
    if (/^(\d)\1{10}$/.test(cleanCPF)) {
        return false;
    }

    // Calcula primeiro dígito verificador
    let sum = 0;
    let multiplier = 10;
    for (let i = 0; i < 9; i++) {
        sum += parseInt(cleanCPF[i]) * multiplier;
        multiplier--;
    }
    let remainder = sum % 11;
    const digit1 = remainder < 2 ? 0 : 11 - remainder;

    // Calcula segundo dígito verificador
    sum = 0;
    multiplier = 11;
    for (let i = 0; i < 10; i++) {
        sum += parseInt(cleanCPF[i]) * multiplier;
        multiplier--;
    }
    remainder = sum % 11;
    const digit2 = remainder < 2 ? 0 : 11 - remainder;

    // Verifica se os dígitos conferem
    return digit1 === parseInt(cleanCPF[9]) && digit2 === parseInt(cleanCPF[10]);
}

// Exemplos de uso:
console.log(validateCPF('123.456.789-09')); // false
console.log(validateCPF('11144477735'));     // true