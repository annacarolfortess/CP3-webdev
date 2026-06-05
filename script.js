let filmes = ["Maze runner", "Jogos vorazes", "Harry Potter"];

renderizarLista();

function fazerLogin() {

    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;

    let erro = document.getElementById("login-erro");

    erro.textContent = "";

    if (usuario === "" || senha === "") {
        erro.textContent = "Preencha todos os campos.";
        return;
    }

    if (usuario === "aluno" && senha === "fiap2025") {

        document.getElementById("login-section")
            .classList.add("oculto");

        document.getElementById("app-section")
            .classList.remove("oculto");

    } else {
        erro.textContent = "Usuário ou senha inválidos.";
    }
}

function renderizarLista() {

    let lista = document.getElementById("lista");

    lista.innerHTML = "";

    for (let i = 0; i < filmes.length; i++) {

        lista.innerHTML += `
            <li>
                ${filmes[i]}

                <div class="acoes">
                    <button onclick="editarItem(${i})">
                        Editar
                    </button>

                    <button onclick="removerItem(${i})">
                        Remover
                    </button>
                </div>
            </li>
        `;
    }
}

function adicionarFinal() {

    let input = document.getElementById("novo-item");

    let valor = input.value.trim();

    let erro = document.getElementById("item-erro");

    erro.textContent = "";

    if (valor === "") {
        erro.textContent = "Digite um filme.";
        return;
    }

    filmes.push(valor);

    input.value = "";

    renderizarLista();
}

function adicionarInicio() {

    let input = document.getElementById("novo-item");

    let valor = input.value.trim();

    let erro = document.getElementById("item-erro");

    erro.textContent = "";

    if (valor === "") {
        erro.textContent = "Digite um filme.";
        return;
    }

    filmes.unshift(valor);

    input.value = "";

    renderizarLista();
}

function editarItem(indice) {

    let novoValor = prompt(
        "Editar filme:",
        filmes[indice]
    );

    if (novoValor === null) {
        return;
    }

    novoValor = novoValor.trim();

    if (novoValor === "") {
        return;
    }

    filmes[indice] = novoValor;

    renderizarLista();
}

function removerItem(indice) {

    filmes.splice(indice, 1);

    renderizarLista();
}