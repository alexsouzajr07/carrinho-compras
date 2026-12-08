let total = 0;

function adicionar(){
    let produto = document.getElementById('produto').value;
    let nomeProduto = produto.split('-')[0];
    let precoProduto = produto.split('R$')[1];
    let quantidade = document.getElementById('quantidade').value;
    let preco = precoProduto * quantidade;
    let carrinho = document.getElementById('lista-produtos');
    if(quantidade > 0){
        carrinho.innerHTML += `<section class="carrinho__produtos__produto">
             <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$${preco}</span>
            </section>`;
            total += preco;
            let campoTotal = document.getElementById('valor-total');
            campoTotal.textContent = `R$${total}`;
            document.getElementById('quantidade').value = 0;
        } else{
            alert('Escolha uma quantidade de produtos válidas');
        }
}

function limpar(){
    total = 0
    document.getElementById('lista-produtos').innerHTML = ''
    document.getElementById('valor-total').textContent = 'R$0'
}
