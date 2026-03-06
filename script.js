async function buscarCep() {
    const uf = document.getElementById('uf').value.trim();
    const cidade = document.getElementById('cidade').value.trim();
    const rua = document.getElementById('rua').value.trim();
    const listaCeps = document.getElementById('lista-ceps');
    const resultadoDiv = document.getElementById('resultado');

    // Validação básica
    if (uf.length !== 2 || cidade.length < 3 || rua.length < 3) {
        alert("Por favor, preencha todos os campos. Cidade e Rua precisam de ao menos 3 letras.");
        return;
    }

    try {
        const url = `https://viacep.com.br/ws/${uf}/${cidade}/${rua}/json/`;
        const resposta = await fetch(url);
        const dados = await resposta.json();

        if (dados.length === 0) {
            alert("Nenhum CEP encontrado para este endereço.");
            return;
        }

        // Limpa resultados anteriores
        listaCeps.innerHTML = "";
        resultadoDiv.classList.remove('hidden');

        // A API pode retornar mais de um CEP (por exemplo, se a rua for muito longa)
        dados.forEach(item => {
            const div = document.createElement('div');
            div.className = 'item-cep';
            div.innerHTML = `
                <p><strong>CEP:</strong> ${item.cep}</p>
                <p><strong>Logradouro:</strong> ${item.logradouro}</p>
                <p><strong>Bairro:</strong> ${item.bairro}</p>
                <p><strong>Localidade:</strong> ${item.localidade} - ${item.uf}</p>
            `;
            listaCeps.appendChild(div);
        });

    } catch (erro) {
        console.error("Erro na busca:", erro);
        alert("Erro ao consultar o serviço. Verifique se os nomes estão corretos.");
    }
}