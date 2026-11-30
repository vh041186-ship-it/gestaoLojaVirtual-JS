export function validandoProduto(loja)
{
    const erros = [];
    if(!Array.isArray(loja.produtos))
    {
        erros.push("Produtos nao e um array");
        console.log(erros);
        return false;
    }
    if(loja.produtos.length === 0)
    {
        erros.push("Não ha nenhum produto");
        return false;
    }
    return true;
}
export function validacaoProdutos(loja)
{
if (!validandoProduto(loja)) {
        return false;
    }

    return loja.produtos.every(produto => {

        return (
            typeof produto.nome === "string" &&
            produto.nome.trim() !== "" &&

            Number.isInteger(produto.id) &&
            produto.id > 0 &&

            typeof produto.preco === "number" &&
            Number.isFinite(produto.preco) &&
            produto.preco > 0 &&

            Number.isInteger(produto.estoque) &&
            produto.estoque >= 0 &&

            typeof produto.categoria === "string" &&
            produto.categoria.trim() !== ""
        );
    });
}