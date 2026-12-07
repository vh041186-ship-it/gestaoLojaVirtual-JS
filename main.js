export const loja = {
    nome: "TechStore",
    clientes: [
        {
            id: 1,
            nome: "Victor",
            email: "victor@email.com"
        }
    ],
    produtos: [
        {
            id: 101,
            nome: "Teclado mecânico",
            preco: 250,
            estoque: 10,
            categoria: "Periféricos"
        },
        {
            id: 102,
            nome: "Mouse gamer",
            preco: 150,
            estoque: 5,
            categoria: "Periféricos"
        }
    ],
    pedidos: []
};

import * as valid from "./validators/validations.js";
import * as app from "./services/app.js";
import * as catalogo  from "./controlers/produtos.js";
import * as compras from "./services/carrinhoCompras.js";
import * as math from "./services/math.js";
import * as pedido from "./services/pedido.js";
import * as validarPedido from "./validators/validatorPedido.js";
import * as relatorio from "./services/relatorio.js";

//validacoes//

loja.clientes.forEach(a => {
    console.log(valid.validarNome(a.nome));
    console.log(valid.validarEmail(a.email));
});
console.log(app.buscarCliente(loja, 1));

//dados publicos//
console.log("Dados Publicos");
console.log(app.dadosPublicos(loja));

//lista de produtos//
console.log(catalogo.listaProdutos(loja));
console.log(catalogo.buscaProduto(loja, "Mouse gamer"));
console.log(catalogo.filtroCategoria(loja, "Periféricos"));
console.log(catalogo.filtroFaixaPreco(loja, 140, 200));
console.log(catalogo.produtosOrdenadosPorPreco(loja));
console.log(catalogo.disponibilidade(loja));

//carrinho//
console.log(compras.adicionarNoCarrinho(loja, 102, 1, 3));
console.log(compras.adicionarNoCarrinho(loja, 101, 1, 2));
console.log(compras.removerDoCarrinho(102));

console.log("Valor total do carrinho R$" + math.calcularTotal(50));

console.log(pedido.criarPedido(loja, 1, 1001));    

console.log(pedido.buscarPedido(1001));

console.log(pedido.pedidosPendentes());

console.log(pedido.cancelarPedido(1001));

console.log("Faturamento");
console.log("R$" + math.calcularFaturamento());
/*
console.log("\nRetatorios");
console.log("Produto mais caro");
console.log(relatorio.relatorioProdutos(loja));
console.log("Estoque");
console.log(relatorio.semEstoque(loja));
console.log("Pedidos pagos");
console.log(relatorio.pedidosPagos());
console.log("Pedidos em andamento");
console.log(relatorio.emAndamento());
*/
console.log("Produtos mais vendido");
console.log(relatorio.produtoMaisVendido());
