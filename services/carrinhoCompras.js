import * as validCatalogo from "../validators/validationProdutos.js"

 export const carrinho = [];
 export function adicionarNoCarrinho(loja, idProd, idCliente, quantidade)
{
    if(!Number.isInteger(quantidade) || quantidade <= 0)
    {
        return false;
    }
    const produto = loja.produtos.find(a => a.id === idProd)
    const cliente = loja.clientes.find(c => c.id === idCliente)
    if(!produto)
    {
        return false;
    }
    if(quantidade > produto.estoque)
    {
        return false;
    }
    const itemExistente = carrinho.find(a => a.id === idProd)
        if (itemExistente) {
        itemExistente.quantidade += quantidade;
      }
      else
      {
        carrinho.push({
            id: produto.id,
            cliente: cliente.id,
            preco: produto.preco,
            quantidade: quantidade
        })
      }
      return carrinho;
}

export function removerDoCarrinho(id)
{
    if(carrinho.length === 0)
    {
        console.log("O carrinho esta fazio!");
        return carrinho;
    }
    console.log("Produto removido com sucesso!")
    const itemRemover = id;
    const indice = carrinho.findIndex(p => p.id === itemRemover)
    if(indice !== -1)
    {
        carrinho.splice(indice, 1)
        return carrinho;
    }
    return carrinho;   
}

