# GkSorte

# Manual Oficial de Instalação, Configuração e Utilização

**Versão do projeto:** 1.0.0  
**Desenvolvedor e titular:** gkwvx-cmd  
**Tipo:** Sistema independente de geração de números aleatórios  
**Tecnologia:** Node.js  
**Repositório oficial:** https://github.com/gkwvx-cmd/GkSorte

---

## 1. Apresentação

O GkSorte é um software independente desenvolvido por gkwvx-cmd, destinado à geração de números aleatórios.

O sistema foi projetado para selecionar exatamente 15 números distintos dentro de um universo numérico composto por 25 números, compreendidos entre 01 e 25.

O GkSorte possui uma interface web local, um servidor HTTP próprio e uma API para comunicação com outros sistemas.

O processamento do sorteio é realizado no servidor, enquanto a interface apresenta os resultados ao usuário.

O projeto foi desenvolvido com Node.js e utiliza módulos nativos da plataforma, sem necessidade de instalar bibliotecas externas para executar sua versão atual.

## 2. Objetivo do sistema

O objetivo do GkSorte é disponibilizar uma ferramenta simples para geração de combinações numéricas aleatórias.

O sistema pode ser utilizado para:

- Experimentação numérica.
- Entretenimento.
- Seleção aleatória de números.
- Demonstrações técnicas.
- Apoio à organização de atividades que utilizem combinações numéricas.

O GkSorte não prevê resultados futuros e não identifica números com maior probabilidade de serem sorteados.

## 3. Características principais

O sistema apresenta as seguintes características:

- Geração de exatamente 15 números.
- Universo numérico de 25 possibilidades.
- Intervalo de 01 até 25.
- Ausência de números repetidos no mesmo resultado.
- Ordenação crescente dos números apresentados.
- Interface web local.
- Servidor HTTP integrado.
- API HTTP local.
- Geração realizada no servidor.
- Identificação individual das requisições.
- Controle de frequência de requisições.
- Cabeçalhos de segurança HTTP.
- Encerramento controlado do servidor.

## 4. Requisitos para instalação

Antes de instalar o GkSorte, verifique se o dispositivo possui:

- Node.js instalado.
- Git instalado.
- Acesso ao terminal ou linha de comando.
- Navegador atualizado.

### 4.1 Sistemas e ambientes

**Ambientes previstos:**

- Linux.
- Android por meio do Termux.
- Windows.
- macOS.

O GkSorte foi desenvolvido em Node.js e utiliza recursos nativos dessa plataforma.

A compatibilidade com Windows e macOS é tecnicamente esperada, mas ainda depende de confirmação por testes oficiais nesses sistemas.

### 4.2 Verificar o Node.js

No terminal, execute:

```bash
node --version
```

Se o sistema apresentar um número de versão, o Node.js está disponível.

### 4.3 Verificar o Git

Execute:

```bash
git --version
```

Se o terminal apresentar a versão instalada, o Git está disponível.

Caso algum dos comandos não seja reconhecido, instale o respectivo programa antes de continuar.

## 5. Download do projeto

O repositório oficial do GkSorte está hospedado no GitHub:

https://github.com/gkwvx-cmd/GkSorte

Para baixar o projeto, execute:

```bash
git clone https://github.com/gkwvx-cmd/GkSorte.git
```

O Git realizará o download dos arquivos disponíveis no repositório.

A conexão com a internet é necessária durante essa etapa.

## 6. Acessar a pasta do projeto

Depois de concluir o download, entre no diretório:

```bash
cd GkSorte
```

Para conferir os arquivos:

```bash
ls
```

No Windows PowerShell, também é possível utilizar:

```powershell
Get-ChildItem
```

Entre os arquivos importantes estão:

- `server.js`: servidor HTTP principal.
- `sorteador.js`: gerador numérico executado diretamente pelo Node.js.
- `public/index.html`: interface web.
- `README.md`: apresentação e informações do projeto.
- `MANUAL.md`: documentação de instalação e utilização.
- `COPYRIGHT.md`: informações sobre direitos autorais.
- `LICENSE`: licença proprietária do projeto.

## 7. Inicialização do GkSorte

Para iniciar o sistema, execute:

```bash
node server.js
```

O servidor será iniciado no endereço local:

```text
http://127.0.0.1:3000
```

A inicialização apresenta informações no terminal, incluindo o estado do sistema, o endereço e as configurações do sorteio.

O terminal deve permanecer aberto enquanto o servidor estiver em funcionamento.

**Importante:** iniciar o servidor não significa que ele esteja hospedado publicamente na internet. A execução padrão é local.

## 8. Acessar a interface web

Com o servidor em execução, abra o navegador e acesse:

```text
http://127.0.0.1:3000
```

A interface apresenta:

- Identificação do GkSorte.
- Indicador visual do sistema.
- Universo numérico de 01 a 25.
- Quantidade de números por sorteio.
- Grade com os 25 números disponíveis.
- Botão para realizar o sorteio.
- Botão para copiar o resultado.
- Mensagens de funcionamento e resultado.

## 9. Como realizar um sorteio

Para realizar um sorteio:

1. Abra a interface do GkSorte.
2. Localize o botão **SORTEAR 15 NÚMEROS**.
3. Clique no botão.
4. Aguarde o processamento.
5. Confira os números destacados na interface.

O sistema apresentará exatamente 15 números distintos.

Os números selecionados são destacados visualmente na grade.

## 10. Copiar o resultado

Depois de realizar um sorteio, clique no botão:

**COPIAR RESULTADO**

O sistema tentará copiar os números para a área de transferência do dispositivo.

O resultado será organizado no seguinte formato ilustrativo:

```text
01 - 03 - 05 - 07 - 09 - 11 - 13 - 15 - 17 - 19 - 21 - 22 - 23 - 24 - 25
```

O exemplo acima é apenas demonstrativo e não representa um resultado oficial de sorteio.

A função de cópia depende da disponibilidade da API de área de transferência do navegador e das permissões de segurança do ambiente.

## 11. Funcionamento do algoritmo

O GkSorte utiliza um universo de 25 números.

No sorteio realizado pelo servidor, os números são inicialmente organizados em uma coleção de 01 até 25.

O algoritmo aplica o método Fisher-Yates para embaralhar essa coleção.

A geração utiliza o módulo nativo `node:crypto`, por meio da função `randomInt`.

Depois do embaralhamento:

1. O sistema seleciona os primeiros 15 números.
2. Verifica a quantidade selecionada.
3. Verifica a ausência de repetições.
4. Confere se todos estão dentro do intervalo permitido.
5. Organiza o resultado em ordem crescente.
6. Retorna o resultado ao solicitante.

Se uma validação falhar, o sistema não apresenta aquele resultado como um sorteio válido.

## 12. Execução alternativa pelo terminal

O projeto também possui o arquivo `sorteador.js`.

Esse arquivo permite executar uma geração numérica diretamente no terminal, sem iniciar a interface web.

Para utilizar:

```bash
node sorteador.js
```

O resultado será apresentado no próprio terminal.

Essa execução é independente da interface web e do servidor HTTP.

A implementação de `sorteador.js` utiliza seu próprio procedimento de geração, baseado em `Math.random()` e verificação de números repetidos.

## 13. API HTTP

O GkSorte disponibiliza uma API HTTP local.

O endereço-base é:

```text
http://127.0.0.1:3000
```

A API permite consultar o estado do servidor e solicitar a geração de números.

### 13.1 Verificar o estado do servidor

**Método:** GET  
**Rota:** `/api/health`

Endereço completo:

```text
http://127.0.0.1:3000/api/health
```

Exemplo pelo terminal:

```bash
curl http://127.0.0.1:3000/api/health
```

A resposta apresenta informações como:

- Estado do servidor.
- Nome do sistema.
- Versão informada pela implementação.
- Universo numérico.
- Quantidade de números por sorteio.
- Total de sorteios realizados desde a inicialização.
- Tempo de funcionamento do processo.

O contador de sorteios é mantido em memória e reinicia quando o servidor é reiniciado.

### 13.2 Solicitar um sorteio

**Método:** POST  
**Rota:** `/api/draw`

Endereço completo:

```text
http://127.0.0.1:3000/api/draw
```

Exemplo pelo terminal:

```bash
curl -X POST http://127.0.0.1:3000/api/draw \
-H "Content-Type: application/json" \
-d '{}'
```

O corpo JSON deve ser um objeto vazio ou pode ser omitido.

A API não aceita parâmetros adicionais para alterar a quantidade ou o intervalo numérico.

### 13.3 Exemplo de resposta

A resposta de sucesso contém os seguintes campos:

```json
{
  "success": true,
  "id": "identificador-da-requisicao",
  "total": 15,
  "universo": 25,
  "numeros": [
    1, 3, 5, 7, 9,
    11, 13, 15, 17, 19,
    20, 21, 22, 23, 25
  ],
  "timestamp": "data-e-hora-em-formato-ISO"
}
```

Os valores acima são ilustrativos. Cada solicitação válida pode produzir uma combinação diferente.

### 13.4 Respostas e códigos HTTP

| Código | Significado |
|---|---|
| 200 | Solicitação concluída com sucesso. |
| 400 | Corpo da solicitação inválido. |
| 404 | Rota não encontrada. |
| 405 | Método HTTP não permitido. |
| 413 | Corpo da solicitação muito grande. |
| 429 | Limite de requisições atingido. |
| 500 | Erro interno durante o processamento. |

### 13.5 Limite de requisições

A API possui um mecanismo de limitação de frequência.

O limite implementado é de até 30 requisições por endereço de cliente dentro de uma janela de 60 segundos para a rota de sorteio.

Quando o limite é ultrapassado, a API responde com o código HTTP 429.

A resposta pode informar o tempo estimado para uma nova tentativa.

### 13.6 Limite do corpo da requisição

O servidor estabelece um limite de 1.024 bytes para o corpo da solicitação de sorteio.

O envio de um corpo maior que o limite resulta em uma resposta HTTP 413.

## 14. Segurança e funcionamento local

O GkSorte possui mecanismos de proteção implementados no servidor, incluindo:

- Limitação de requisições.
- Validação do corpo recebido.
- Verificação de métodos HTTP.
- Limite de tamanho das solicitações.
- Cabeçalhos de proteção HTTP.
- Política de segurança de conteúdo para a interface.
- Identificadores de requisição.
- Registro de eventos no terminal.
- Tratamento de erros de conexão.
- Encerramento controlado do servidor.

O servidor escuta no endereço `127.0.0.1`, o que significa que sua configuração padrão aceita conexões locais no próprio dispositivo.

A existência desses mecanismos não representa garantia absoluta de segurança contra todas as ameaças.

## 15. Utilização em outros sistemas

A API pode ser utilizada por aplicações locais que consigam realizar requisições HTTP.

Para solicitar um sorteio, o sistema integrado deverá enviar uma requisição POST para:

```text
/api/draw
```

Para consultar o estado do serviço, deverá utilizar:

```text
/api/health
```

A integração depende de o servidor estar em execução e acessível no endereço configurado.

Como o servidor utiliza `127.0.0.1`, aplicações em outros dispositivos não conseguem acessá-lo diretamente pela rede na configuração padrão.

## 16. Solução de problemas

### 16.1 Erro: `node: command not found`

O sistema não encontrou o executável do Node.js.

Verifique se o Node.js está instalado e disponível no PATH.

Execute:

```bash
node --version
```

### 16.2 Erro: `git: command not found`

O Git não está instalado ou não está disponível no PATH.

Instale o Git e tente novamente.

### 16.3 Erro: `Cannot find module`

Verifique:

- Se está dentro da pasta correta.
- Se o arquivo solicitado existe.
- Se o download do projeto foi concluído.
- Se o nome do arquivo foi digitado corretamente.

### 16.4 Erro: `EADDRINUSE`

A porta 3000 já está sendo utilizada por outro processo.

Verifique se existe outra instância do GkSorte em execução.

Se existir, encerre a instância anterior antes de iniciar uma nova.

### 16.5 A página não abre

Verifique:

1. Se o servidor foi iniciado.
2. Se o terminal apresentou uma mensagem de inicialização.
3. Se o endereço digitado está correto.
4. Se a porta 3000 está disponível.
5. Se o processo do Node.js continua em execução.

Endereço correto:

```text
http://127.0.0.1:3000
```

### 16.6 Não foi possível copiar o resultado

Realize um sorteio antes de tentar copiar.

Se o problema continuar, verifique as permissões do navegador e a disponibilidade da área de transferência.

### 16.7 Erro 429

O limite de requisições foi atingido.

Aguarde o período informado pela API antes de realizar novas solicitações.

## 17. Encerramento do sistema

Para encerrar o GkSorte, retorne ao terminal onde o servidor está sendo executado.

Pressione:

```text
CTRL + C
```

O servidor iniciará seu procedimento de encerramento.

Depois da finalização, a interface local deixará de responder até que o servidor seja iniciado novamente.

## 18. Atualização do projeto

Para obter as atualizações disponibilizadas no repositório oficial:

Primeiro, encerre o servidor.

Depois, entre na pasta do projeto:

```bash
cd GkSorte
```

Execute:

```bash
git pull
```

O Git buscará as alterações disponíveis no repositório remoto.

Após a atualização, inicie novamente:

```bash
node server.js
```

Recomenda-se consultar as informações da versão antes de atualizar instalações utilizadas em ambientes importantes.

## 19. Estrutura dos arquivos

A estrutura principal do projeto é organizada da seguinte forma:

```text
GkSorte/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── public/
│   └── index.html
│
├── server.js
├── sorteador.js
├── README.md
├── MANUAL.md
├── COPYRIGHT.md
├── LICENSE
└── .gitignore
```

### Descrição dos arquivos

**server.js**

Responsável pela inicialização do servidor HTTP, atendimento das requisições, geração dos sorteios pela API e mecanismos de segurança.

**sorteador.js**

Implementa uma alternativa de geração numérica diretamente pelo terminal.

**public/index.html**

Contém a interface web do sistema.

**README.md**

Apresenta o projeto e suas informações principais.

**MANUAL.md**

Documenta a instalação, configuração e utilização.

**COPYRIGHT.md**

Identifica o titular dos direitos autorais.

**LICENSE**

Contém os termos da licença proprietária do projeto.

**.gitignore**

Define arquivos e diretórios que não devem ser incluídos no controle de versão.

**.github/workflows/ci.yml**

Contém a configuração do fluxo de integração contínua do projeto.

## 20. Informações sobre sorteios e premiações

O GkSorte é uma ferramenta de geração numérica.

O software não organiza eventos, não recebe apostas, não administra premiações e não garante ganhos financeiros.

A utilização da ferramenta em atividades que envolvam prêmios, concursos ou promoções é responsabilidade de seus respectivos organizadores.

Os organizadores devem verificar as regras e exigências legais aplicáveis à atividade realizada.

O GkSorte não deve ser interpretado como mecanismo de previsão de resultados.

## 21. Direitos autorais e licença

**Projeto:** GkSorte  
**Titular individual:** gkwvx-cmd  
**Ano:** 2026  
**Licença:** GkSorte Proprietary License v1.0.0

Copyright © 2026 gkwvx-cmd.

Todos os direitos reservados.

O GkSorte é um projeto independente, de titularidade individual de gkwvx-cmd.

A disponibilização pública do código-fonte não representa autorização automática para copiar, modificar, redistribuir, sublicenciar ou comercializar o software.

A utilização do projeto está sujeita aos termos estabelecidos no arquivo `LICENSE`.

Componentes de terceiros, quando existentes, permanecem sujeitos às respectivas licenças originais.

## 22. Repositório oficial

O projeto pode ser consultado no endereço:

https://github.com/gkwvx-cmd/GkSorte

Recomenda-se utilizar exclusivamente o repositório oficial para obter os arquivos e acompanhar as atualizações.

## 23. Considerações finais

O GkSorte foi desenvolvido como uma ferramenta independente, com execução local e funcionamento baseado em Node.js.

Este manual tem como finalidade orientar os usuários desde a instalação até a utilização dos recursos disponíveis.

A documentação não constitui uma versão independente do software.

As funcionalidades e características descritas estão sujeitas às alterações realizadas nas futuras versões do projeto.

## 24. Comunidade oficial

O GkSorte possui uma comunidade oficial no Discord, destinada à interação entre usuários e ao acompanhamento do projeto.

Por meio da comunidade, os participantes podem:

- Conversar sobre o GkSorte.
- Compartilhar dúvidas e sugestões.
- Receber comunicados sobre atualizações.
- Acompanhar novidades do projeto.
- Participar de discussões relacionadas ao desenvolvimento.

### 24.1 Acesso à comunidade

**Servidor oficial:** Comunidade GkSorte

**Plataforma:** Discord

**Convite de acesso:**

https://discord.gg/aaTye4mM69

A participação na comunidade está sujeita às regras estabelecidas no próprio servidor.

O servidor é um espaço comunitário independente e não substitui o repositório oficial do projeto.
---

**GkSorte**

Sistema independente de geração de números aleatórios.

Desenvolvido por **gkwvx-cmd**.

Copyright © 2026 gkwvx-cmd. Todos os direitos reservados.
