// Seleciona todas as divs que possuem a classe "linha"
// (cada suspeito, arma ou local)

document.querySelectorAll(".linha").forEach(linha => {
// Pega o valor do atributo data-item da div
// Ex: <div class="linha" data-item="Sargento Bigode">

    const nome = linha.dataset.item;
    // ----- CRIA O TEXTO DO ITEM -----

    const label = document.createElement("span");
    // Cria um elemento <span> para mostrar o nome

    label.textContent = nome;
    // Coloca o nome dentro do span

    linha.appendChild(label);
    // Adiciona o span dentro da div .linha

    const checkboxes = [];
    // Array que vai armazenar os 6 checkboxes criados

    // Cria os 6 checkboxes
    for (let i = 0; i < 6; i++) {
    // Loop que roda 6 vezes (para criar 6 caixas)

        const cb = document.createElement("input");
        // Cria um elemento <input>

        cb.type = "checkbox";
        // Define que o input será do tipo checkbox


        cb.addEventListener("change", () => {
        // Sempre que o checkbox for marcado ou desmarcado,
        // essa função será executada

            const algumMarcado = checkboxes.some(c => c.checked);
            // Verifica se pelo menos UM checkbox está marcado
            // .some() retorna true se encontrar algum marcado

            label.classList.toggle("riscado", algumMarcado);
            // Se algum estiver marcado, adiciona a classe "riscado"
            // Se nenhum estiver marcado, remove a classe
        });

        checkboxes.push(cb);
        // Guarda o checkbox dentro do array

        linha.appendChild(cb);
        // Adiciona o checkbox na div .linha

    }
});