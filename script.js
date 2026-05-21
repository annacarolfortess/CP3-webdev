let jogadores = ["Giorgian de Arrascaeta", "Cristiano Ronaldo", "Lionel Messi"];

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

    for (let i = 0; i < jogadores.length; i++) {

        lista.innerHTML += `
            <li>
                ${jogadores[i]}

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
        erro.textContent = "Digite um jogador.";
        return;
    }

    jogadores.push(valor);

    input.value = "";

    renderizarLista();
}

function adicionarInicio() {

    let input = document.getElementById("novo-item");

    let valor = input.value.trim();

    let erro = document.getElementById("item-erro");

    erro.textContent = "";

    if (valor === "") {
        erro.textContent = "Digite um jogador.";
        return;
    }

    jogadores.unshift(valor);

    input.value = "";

    renderizarLista();
}

function editarItem(indice) {

    let novoValor = prompt(
        "Editar jogador:",
        jogadores[indice]
    );

    if (novoValor === null) {
        return;
    }

    novoValor = novoValor.trim();

    if (novoValor === "") {
        return;
    }

    jogadores[indice] = novoValor;

    renderizarLista();
}

function removerItem(indice) {

    jogadores.splice(indice, 1);

    renderizarLista();
}