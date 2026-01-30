# Validador de CPF em JavaScript

## 📋 Descrição do Projeto

Este projeto implementa um validador de CPF (Cadastro de Pessoas Físicas) em JavaScript puro. A aplicação valida números de CPF conforme as regras oficiais brasileiras, incluindo a verificação dos dígitos verificadores.

## 📁 Estrutura do Projeto

```
copilot/
├── index.js              # Arquivo principal com testes
├── src/
│   └── cpf.js           # Módulo com a função validarCPF
└── README.md            # Este arquivo
```

## 🔧 Pré-requisitos

- **Node.js** (versão 12 ou superior)
- Um terminal de comando (CMD, PowerShell, Bash, etc.)

Para verificar se o Node.js está instalado, execute:
```bash
node --version
```

## 📥 Instalação

1. **Clone ou baixe o projeto** para sua máquina
2. **Abra o terminal** e navegue até a pasta do projeto:
   ```bash
   cd c:\Users\Andreza\Documents\copilot
   ```
   
   Ou no Linux/Mac:
   ```bash
   cd ~/Documents/copilot
   ```

## ▶️ Como Executar o Projeto

### Passo 1: Abrir o Terminal
- No Windows: Pressione `Win + R`, digite `cmd` ou `powershell` e pressione Enter
- No Linux/Mac: Abra o terminal normalmente

### Passo 2: Navegar até a pasta do projeto
```bash
cd c:\Users\Andreza\Documents\copilot
```

### Passo 3: Executar o arquivo principal
```bash
node index.js
```

### Resultado esperado
O console exibirá os resultados dos testes de validação de CPF:

```
=== TESTES DE VALIDAÇÃO DE CPF ===

--- CPFs Válidos ---
CPF 063.322.493-66: true
CPF 06332249366: true
CPF 111.444.777-35: true
CPF 11144477735: true

--- CPFs Inválidos ---
CPF 123.456.789-00: false
CPF 12345678900: false
CPF 111.111.111-11: false
CPF 000.000.000-00: false
CPF 123.456.789: false
CPF 12345: false

--- CPFs com Formatos Mistos ---
CPF 063-322-493-66: true
CPF 063/322/493/66: true
```

## 📚 Descrição dos Arquivos

### `index.js`
Arquivo principal do projeto que:
- Importa a função `validarCPF` do módulo `src/cpf.js` usando `require()`
- Executa uma série de testes com CPFs válidos e inválidos
- Imprime os resultados no console

**Como usar o módulo em seu próprio código:**
```javascript
const validarCPF = require('./src/cpf.js');

// Testar um CPF
if (validarCPF('063.322.493-66')) {
    console.log('CPF válido!');
} else {
    console.log('CPF inválido!');
}
```

### `src/cpf.js`
Módulo que exporta a função `validarCPF` com a seguinte funcionalidade:

**Parâmetros:**
- `cpf` (string): O número do CPF a validar. Aceita formatos com ou sem pontuação
  - Com pontuação: `"063.322.493-66"`
  - Sem pontuação: `"06332249366"`

**Retorno:**
- `true`: Se o CPF é válido
- `false`: Se o CPF é inválido

**Validações realizadas:**
- ✓ Verifica se o CPF possui exatamente 11 dígitos
- ✓ Rejeita CPFs com todos os dígitos iguais (ex: "111.111.111-11")
- ✓ Valida o primeiro dígito verificador
- ✓ Valida o segundo dígito verificador

## 🧪 Exemplos de Uso

### CPFs Válidos (retornam `true`)
```javascript
validarCPF("063.322.493-66")   // true
validarCPF("06332249366")       // true
validarCPF("111.444.777-35")   // true
validarCPF("111-444-777-35")   // true (formatos diferentes)
```

### CPFs Inválidos (retornam `false`)
```javascript
validarCPF("123.456.789-00")   // false - dígitos verificadores incorretos
validarCPF("111.111.111-11")   // false - todos os dígitos iguais
validarCPF("12345")             // false - menos de 11 dígitos
validarCPF("123.456.789-001")   // false - mais de 11 dígitos
```

## 💡 Como Modificar os Testes

Para adicionar novos testes, edite o arquivo `index.js`:

1. Abra o arquivo `index.js` em seu editor de texto
2. Adicione novas linhas seguindo o padrão:
   ```javascript
   console.log(`CPF seu.cpf.aqui: ${validarCPF("seu.cpf.aqui")}`);
   ```
3. Salve o arquivo
4. Execute novamente com `node index.js`

## 🔐 Características de Segurança

- Usa apenas JavaScript nativo, sem dependências externas
- Não faz requisições à internet
- Valida corretamente os dígitos verificadores conforme as regras do CPF
- Rejeita CPFs com padrões inválidos

## 📝 Algoritmo de Validação

O CPF é validado através de dois dígitos verificadores calculados por:

1. **Primeiro dígito verificador:**
   - Multiplica os 9 primeiros dígitos por 10, 9, 8... 2
   - Calcula o resto da divisão por 11
   - Se resto >= 10, o dígito é 0, senão é o próprio resto

2. **Segundo dígito verificador:**
   - Multiplica os 10 primeiros dígitos por 11, 10, 9... 2
   - Calcula o resto da divisão por 11
   - Se resto >= 10, o dígito é 0, senão é o próprio resto

## ❓ Perguntas Frequentes

**P: Posso usar este módulo em um projeto Node.js?**
R: Sim! Importe a função com `require('./src/cpf.js')` em qualquer arquivo.

**P: E se quiser usar em um navegador (frontend)?**
R: Será necessário adaptar o módulo para usar export/import ES6 ou empacotar com webpack/browserify.

**P: O módulo valida apenas CPF?**
R: Sim, no momento valida apenas CPF. Pode ser estendido para validar outros documentos.

**P: Preciso de conexão à internet?**
R: Não, a validação é realizada totalmente offline.

## 📞 Suporte

Se encontrar problemas ao executar o projeto, verifique:
1. Se o Node.js está instalado: `node --version`
2. Se você está na pasta correta do projeto
3. Se os arquivos não foram movidos ou deletados
4. Se há permissão de leitura nos arquivos

---

**Data de criação:** 29 de janeiro de 2026  
**Versão:** 1.0.0
