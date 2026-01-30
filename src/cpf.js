/**
 * Valida um número de CPF (Cadastro de Pessoas Físicas) conforme as regras oficiais.
 * 
 * Esta função realiza a validação completa de um CPF, incluindo a verificação
 * dos dígitos verificadores de acordo com o algoritmo padrão brasileiro.
 * 
 * @param {string} cpf - O número do CPF a ser validado. Pode estar formatado
 *                       (com pontos e hífens) ou sem formatação (apenas dígitos).
 *                       Exemplos: "063.322.493-66" ou "06332249366"
 * 
 * @returns {boolean} Retorna true se o CPF é válido, false caso contrário.
 * 
 * @description
 * A função valida:
 * - Se o CPF possui exatamente 11 dígitos
 * - Se não contém todos os dígitos iguais (como "111.111.111-11")
 * - Se o primeiro dígito verificador está correto
 * - Se o segundo dígito verificador está correto
 * 
 * @example
 * // Retorna true
 * validarCPF("063.322.493-66");
 * validarCPF("06332249366");
 * 
 * @example
 * // Retorna false
 * validarCPF("123.456.789-00");
 * validarCPF("111.111.111-11");
 * validarCPF("12345");
 * 
 * @note Não utiliza bibliotecas externas, apenas JavaScript nativo.
 */
function validarCPF(cpf) {
    // Remover pontuação
    cpf = cpf.replace(/[^\d]+/g, '');

    // Verificar se o CPF tem 11 dígitos
    if (cpf.length !== 11) {
        return false;
    }

    // Verificar se todos os dígitos são iguais
    if (/^(\d)\1+$/.test(cpf)) {
        return false;
    }

    // Validar os dígitos verificadores
    let soma = 0;
    let resto;

    for (let i = 1; i <= 9; i++) {
        soma += parseInt(cpf.substring(i - 1, i)) * (11 - i);
    }

    resto = (soma * 10) % 11;

    if (resto === 10 || resto === 11) {
        resto = 0;
    }

    if (resto !== parseInt(cpf.substring(9, 10))) {
        return false;
    }

    soma = 0;
    for (let i = 1; i <= 10; i++) {
        soma += parseInt(cpf.substring(i - 1, i)) * (12 - i);
    }

    resto = (soma * 10) % 11;

    if (resto === 10 || resto === 11) {
        resto = 0;
    }

    if (resto !== parseInt(cpf.substring(10, 11))) {
        return false;
    }

    return true;
}

module.exports = validarCPF;