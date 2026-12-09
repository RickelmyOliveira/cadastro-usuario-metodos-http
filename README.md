# Cadastro de Clientes
 
Projeto front-end simples para cadastrar, listar e remover clientes, consumindo uma API fake criada no [mockapi.io](https://mockapi.io).
 
## Funcionalidades
 
- Listar os clientes cadastrados ao abrir a página (GET)
- Cadastrar um novo cliente com nome e email (POST)
- Remover um cliente da lista (DELETE)
 
## Tecnologias
 
- HTML5
- CSS3
- JavaScript (Fetch API)
- mockapi.io
 
## Estrutura do projeto
 
```
├── index.html   # estrutura da página
├── style.css    # estilos
├── scrypt.js    # lógica e chamadas à API
└── README.md
```

## Endpoints utilizados
 
| Método | Rota | Descrição |
|---|---|---|
| GET | `/usuario` | Lista os clientes |
| POST | `/usuario` | Cadastra um cliente |
| DELETE | `/usuario/:id` | Remove um cliente |