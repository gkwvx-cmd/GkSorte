# GkSorte

**Sistema local de geração de números aleatórios**

Versão: 2.0.0
Desenvolvedor: gkwvx-cmd

## Sobre o projeto

O GkSorte é um software independente desenvolvido por
gkwvx-cmd.

O sistema gera exatamente 15 números distintos,
selecionados aleatoriamente dentro do intervalo
de 1 a 25.

## Funcionalidades

- Geração de 15 números distintos.
- Universo numérico de 1 a 25.
- Interface web local.
- API HTTP local.
- Histórico dos últimos 50 sorteios.
- Atualização do histórico na interface.
- Proteção contra excesso de requisições.
- Resposta HTTP 429 quando o limite é excedido.
- Cabeçalho Retry-After para informar o tempo de espera.
- Validação das requisições no servidor.

## Histórico

O sistema mantém os últimos 50 sorteios em memória.

Os registros mais recentes aparecem primeiro.
Quando um novo sorteio ultrapassa o limite,
o registro mais antigo é descartado.

**Importante:** o histórico é temporário e é apagado
quando o servidor é reiniciado.

## Proteção contra requisições

O servidor permite até 30 requisições por janela
de 60 segundos, conforme o controle de acesso
implementado no projeto.

Ao ultrapassar o limite, o servidor retorna HTTP 429
e informa o tempo de espera pelo cabeçalho Retry-After.

## Requisitos

- Node.js instalado.
- Navegador atualizado.
- Sistema operacional com suporte ao Node.js.

## Como executar

Entre na pasta do projeto:

    cd ~/GkSorte

Inicie o servidor:

    node server.js

Acesse pelo navegador:

    http://127.0.0.1:3000

## API

### Verificar o estado do servidor

    GET /api/health

### Realizar um sorteio

    POST /api/draw

### Consultar o histórico

    GET /api/history

## Direitos autorais

Copyright © 2026 gkwvx-cmd.

Todos os direitos reservados.

O uso do software está sujeito aos termos
da licença proprietária disponível no arquivo LICENSE.

Consulte também COPYRIGHT.md.

## Licença

GkSorte Proprietary License v1.0.0.
