\# RPC issue (rayls\_devnet) — error 522



Data/Hora: 01/02/2026

Projeto: qa-engineering-challenge-rayls



\## Comando

npx hardhat test --network rayls\_devnet



\## Resultado

HH110: Invalid JSON-RPC response received: error code: 522



Observação:

Localmente (Hardhat network) os testes passam: `npx hardhat test` -> 14 passing.

O erro ocorre somente ao apontar para o RPC da devnet.



