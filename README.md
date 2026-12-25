# GkSorte

Sistema local de geração de números aleatórios.

## Sobre o projeto

O GkSorte é um software independente desenvolvido por
gkwvx-cmd.

O sistema gera exatamente 15 números distintos,
selecionados aleatoriamente dentro do intervalo
de 1 a 25.

## Características

- Geração de 15 números.
- Universo de 25 números.
- Não permite números repetidos no mesmo sorteio.
- Interface web local.
- API HTTP local.
- Geração aleatória no servidor.

## Requisitos

- Node.js
- Linux, Windows ou macOS.

## Como executar

Entre na pasta do projeto:

    cd ~/GK-Numbers

Inicie o servidor:

    node server.js

Acesse pelo navegador:

    http://127.0.0.1:3000

## API

Verificar o estado do servidor:

    GET /api/health

Realizar um sorteio:

    POST /api/draw

## Direitos autorais

Copyright © 2026 gkwvx-cmd.

Todos os direitos reservados.

O uso do software está sujeito aos termos
da licença proprietária disponível no arquivo LICENSE.

Consulte também COPYRIGHT.md.

## Licença

GkSorte Proprietary License v1.0.0.
