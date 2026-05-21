let jogadores = ["Giorgian de Arrascaeta", "Cristiano Ronaldo", "Lionel Messi"];

// RENDERIZAÇÃO INICIAL
renderizarLista();


// LOGIN
function fazerLogin() {

    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;

    let erro = document.getElementById("login-erro");

    erro.textContent = "";

    // VALIDAÇÃO CAMPOS VAZIOS
    if (usuario === "" || senha === "") {
        erro.textContent = "Preencha todos os campos.";
        return;
    }

    // LOGIN CORRETO
    if (usuario === "aluno" && senha === "fiap2025") {

        document.getElementById("login-section")
            .classList.add("oculto");

        document.getElementById("app-section")
            .classList.remove("oculto");

    } else {
        erro.textContent = "Usuário ou senha inválidos.";
    }
}


// RENDERIZAR LISTA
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


// ADICIONAR NO FINAL
function adicionarFinal() {

    let input = document.getElementById("novo-item");

    let valor = input.value.trim();

    let erro = document.getElementById("item-erro");

    erro.textContent = "";

    // VALIDAÇÃO
    if (valor === "") {
        erro.textContent = "Digite um jogador.";
        return;
    }

    jogadores.push(valor);

    input.value = "";

    renderizarLista();
}


// ADICIONAR NO INÍCIO
function adicionarInicio() {

    let input = document.getElementById("novo-item");

    let valor = input.value.trim();

    let erro = document.getElementById("item-erro");

    erro.textContent = "";

    // VALIDAÇÃO
    if (valor === "") {
        erro.textContent = "Digite um jogador.";
        return;
    }

    jogadores.unshift(valor);

    input.value = "";

    renderizarLista();
}


// EDITAR ITEM
function editarItem(indice) {

    let novoValor = prompt(
        "Editar jogador:",
        jogadores[indice]
    );

    // CANCELAR
    if (novoValor === null) {
        return;
    }

    novoValor = novoValor.trim();

    // CAMPO VAZIO
    if (novoValor === "") {
        return;
    }

    jogadores[indice] = novoValor;

    renderizarLista();
}


// REMOVER ITEM
function removerItem(indice) {

    jogadores.splice(indice, 1);

    renderizarLista();
}