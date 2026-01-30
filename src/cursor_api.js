// Função para buscar endereço por CEP usando a API ViaCEP
async function fetchAddressByCEP(cep) {
    // Remove todos os caracteres não numéricos
    const digits = cep.replace(/\D/g, '');
    
    // Valida se tem exatamente 8 dígitos
    if (digits.length !== 8) {
        throw new Error('CEP deve conter exatamente 8 dígitos');
    }
    
    try {
        // Faz a requisição GET para a API ViaCEP
        const response = await fetch(`https://viacep.com.br/ws/${digits}/json/`);
        
        // Valida o status HTTP
        if (!response.ok) {
            throw new Error(`Erro na requisição: ${response.status} ${response.statusText}`);
        }
        
        // Converte a resposta para JSON
        const data = await response.json();
        
        // Verifica se o CEP foi encontrado (ViaCEP retorna erro quando não encontra)
        if (data.erro === true) {
            throw new Error('CEP não encontrado');
        }
        
        // Retorna apenas os campos solicitados
        return {
            cep: data.cep,
            logradouro: data.logradouro,
            bairro: data.bairro,
            localidade: data.localidade,
            uf: data.uf
        };
        
    } catch (error) {
        // Se já é um Error lançado por nós, re-lança
        if (error instanceof Error) {
            throw error;
        }
        // Caso contrário, lança um erro genérico
        throw new Error(`Erro ao buscar endereço: ${error.message}`);
    }
}

(async () => {
    try {
        const endereco = await fetchAddressByCEP('63475000');
        console.log(endereco);
        // { cep: '01310-100', logradouro: 'Avenida Paulista', bairro: 'Bela Vista', localidade: 'São Paulo', uf: 'SP' }
    } catch (error) {
        console.error(error.message);
    }
})();

// Exemplo de uso:
// (async () => {
//     try {
//         const endereco = await fetchAddressByCEP('01310-100');
//         console.log(endereco);
//         // { cep: '01310-100', logradouro: 'Avenida Paulista', bairro: 'Bela Vista', localidade: 'São Paulo', uf: 'SP' }
//     } catch (error) {
//         console.error(error.message);
//     }
// })();
