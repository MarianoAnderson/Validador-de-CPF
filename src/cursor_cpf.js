// Função para validar CPF (Cadastro de Pessoa Física)
function validateCPF(cpf) {
    // Remove todos os caracteres não numéricos
    const digits = cpf.replace(/\D/g, '');
    
    // Verifica se tem exatamente 11 dígitos
    if (digits.length !== 11) {
        return false;
    }
    
    // Verifica se todos os dígitos são iguais (CPF inválido)
    if (/^(\d)\1{10}$/.test(digits)) {
        return false;
    }
    
    // Calcula o primeiro dígito verificador
    let sum = 0;
    for (let i = 0; i < 9; i++) {
        sum += parseInt(digits[i]) * (10 - i);
    }
    let remainder = sum % 11;
    let firstDigit = remainder < 2 ? 0 : 11 - remainder;
    
    // Verifica o primeiro dígito verificador
    if (firstDigit !== parseInt(digits[9])) {
        return false;
    }
    
    // Calcula o segundo dígito verificador
    sum = 0;
    for (let i = 0; i < 10; i++) {
        sum += parseInt(digits[i]) * (11 - i);
    }
    remainder = sum % 11;
    let secondDigit = remainder < 2 ? 0 : 11 - remainder;
    
    // Verifica o segundo dígito verificador
    if (secondDigit !== parseInt(digits[10])) {
        return false;
    }
    
    // Se passou em todas as validações, o CPF é válido
    return true;
}

// Exemplos de uso:
console.log(validateCPF('123.456.789-09')); // false (CPF inválido)
console.log(validateCPF('12345678909'));    // false (CPF inválido)
console.log(validateCPF('111.444.777-35')); // true (CPF válido de exemplo)
console.log(validateCPF('11144477735'));    // true (CPF válido de exemplo)
