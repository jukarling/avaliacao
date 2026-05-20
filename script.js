function buscar_adm() {

    fetch('dados.json')
        .then(response => response.json())
        .then(dados => {
            const tbody = document.getElementById('lugar');
            tbody.innerHTML = ""; 

            dados.forEach(item => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${item.Nome}</td>
                    <td>${item.Idade}</td>
                    <td>${item.Cidade}</td>
                    <td>${item.DatadeNascimento}</td>
                    <td>${item.Cpf}</td>
                    <td>${item.Cidadenatal}</td>
                    <td>
        <button onclick="editar(this)">Editar</button>
        </td>            
                `;
                tbody.appendChild(tr);
            });
        })
        .catch(error => {
            console.error("Erro ao carregar dados:", error);
        });
}

function editar(botao)  {

    const colunas = linha.querySelectorAll('td');
    const novoNome = prompt ("Novo nome:", colunas[0].innerText);
    const novaIdade = prompt("Nova Idade:", colunas[1].innerText);

    if (novoNome !== null) {
        colunas[0].innerText = novoNome;
    }

    if (novaIdade !== null) {
        colunas[1].innerText = novaIdade;
    }
}
