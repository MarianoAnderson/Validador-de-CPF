async function fetchAddressByCEP(cep) {
    // Validate CEP format (8 digits)
    const cepRegex = /^\d{8}$/;
    if (!cepRegex.test(cep)) {
        throw new Error('CEP inválido. Digite 8 dígitos.');
    }

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        
        // Validate HTTP status
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }

        const data = await response.json();

        // Check if CEP was found
        if (data.erro) {
            throw new Error('CEP não encontrado.');
        }

        // Return formatted address
        return {
            cep: data.cep,
            logradouro: data.logradouro,
            bairro: data.bairro,
            localidade: data.localidade,
            uf: data.uf
        };
    } catch (error) {
        if (error instanceof Error && error.message.includes('CEP não encontrado')) {
            throw error;
        }
        throw new Error(`Erro ao buscar CEP: ${error.message}`);
    }
}


// Example usage:
// fetchAddressByCEP('01310100')
//   .then(address => console.log(address))
//   .catch(error => console.error(error.message));