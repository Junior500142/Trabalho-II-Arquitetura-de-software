Gerenciador de Compromissos 
Trabalho 2 — Arquitetura de Software

Alunos

Elias Júnior - 202426610011

Guilherme Machado - 202426610008

---
O sistema permite:

- Listar compromissos cadastrados.  
- Adicionar novos compromissos.

Regra de negócio:

O sistema não deve permitir sobreposição de períodos.  
Um novo compromisso não pode ser cadastrado se já existir outro compromisso no mesmo período.

---
Intalação

npm install
O banco (database.db) é criado automaticamente na primeira execução do CLI ou da API REST.

5. Como Executar

Listar compromissos:
npx ts-node src/adapters/cli.ts listar

Adicionar compromisso:
npx ts-node src/adapters/cli.ts adicionar "25/12/2025" "14:00" "15:00" "Reunião de Natal"

Modo API REST 

Iniciar servidor REST:
npx ts-node src/adapters/rest.ts

Endpoints:

GET /compromissos
Retorna todos os compromissos.

POST /compromissos
Exemplo de body JSON:

json
{
  "data": "25/12/2025",
  "hora_inicio": "14:00",
  "hora_fim": "15:00",
  "descricao": "Reunião de Natal"
}

---


