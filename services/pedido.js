import * as car from "./carrinhoCompras.js"
import * as math from "./math.js"
import * as cliente from "./app.js"

export const pedidos = [];

export function criarPedido(loja, clienteId)
{
    const cliente = car.carrinho.find(a => a.id === clienteId)
    const idPed = Math.floor(Math.random() * 100) + 1;
    const recebePedido = car.carrinho.map(a => {
        return{
            id: idPed,
            cliente: cliente,
            produto: a.nome,
            quantidade: a.quantidade,
            total: math.calcularTotal(50),
            status: "Pago"
        }
    })
    pedidos.push(...recebePedido);
    return pedidos;
}
export function buscarPedido()
{
    console.log("Pedido encontrado!")
    const buscar = pedidos.id;
    const buscapedido = pedidos.find(b => b.idPedido === buscar)
    return buscapedido;
}
export function pedidosPendentes()
{
    const pendentes = pedidos.find(a => a.status === "Pendente")
    console.log("Pedidos pendentes")
    return pendentes;
}
export function cancelarPedido()
{
    const procurar = pedidos.id;
    const pedidoId = pedidos.find(a => a.id === procurar)
    if(!procurar && pedidoId.status !== "Cancelado")
    {
        console.log("Pedido cancelado");
        pedidoId.status = "Cancelado"
        return pedidos
    }
    console.log("Pedido ja esta cancelado");
    return pedidos;
}

