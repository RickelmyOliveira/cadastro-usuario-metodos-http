const lista = document.getElementById("listaClientes")

fetch("https://6b19114e024dcaf4a4c1cf9d.mockapi.io/usuario")
.then(resposta => resposta.json())
.then((listaClientes) => {
    listaClientes.forEach(cliente => {
        const item =document.createElement("li");
        item.innerHTML = `${cliente.nome} - ${cliente.email} <button onclick="remove('${cliente.id}')">x</button>`;
        lista.appendChild(item)
    })
})

document.getElementById("add").addEventListener("click", () => {
    const descricaoNome = document.getElementById("nome").value;
    const descricaoEmail = document.getElementById("email").value;

    fetch("https://6b19114e024dcaf4a4c1cf9d.mockapi.io/usuario", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ nome: descricaoNome, email: descricaoEmail })
    })
    .then(resposta => resposta.json())
    .then(cliente => {
        const item = document.createElement("li");
        item.innerHTML = `${cliente.nome} - ${cliente.email} <button onclick="remove('${cliente.id}')">x</button>`;
        lista.appendChild(item);
    });
});

function remove(id){
    const item = event.target.closest("li");
    fetch(`https://6b19114e024dcaf4a4c1cf9d.mockapi.io/usuario/${id}`, {
        method: "DELETE"
    })
    .then(resposta => {
        if (resposta.ok) {
            item.remove();
        }
    });
}