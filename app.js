const botaoCarrinho = document.getElementById('botaoCarrinho');

botaoCarrinho.addEventListener('click', () => {
    botaoCarrinho.disabled = true;
    botaoCarrinho.textContent = "Adicionado...";
    botaoCarrinho.style.backgroundColor = "4caf50";

    setTimeout(() => {
        botaoCarrinho.disabled = false;
        botaoCarrinho.textContent = "Adicionar ao carrinho";
        botaoCarrinho.style.backgroundColor = "1a73e8"
    })
})
