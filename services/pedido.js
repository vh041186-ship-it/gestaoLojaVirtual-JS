import * as car from "./carrinhoCompras.js"
import * as math from "./math.js"
import * as cliente from "./app.js"

export const pedidos = [];
car.carrinho
export function criarPedido(loja, clienteId, idpedido)
{
    const cliente = car.carrinho.find(a => a.id === clienteId)
    const idPed = Math.floor(Math.random() * 100) + 1;
    const recebePedido = car.carrinho.map(a => {
        return{
            id: idpedido,
            cliente: a.cliente,
            produto: a.id,
            quantidade: a.quantidade,
            total: math.calcularTotal(50),
            status: "Pago"
        }
    })
    pedidos.push(...recebePedido);
    return pedidos;
}
export function buscarPedido(id)
{
    console.log("Pedido encontrado!")
    const buscar = id;
    const buscapedido = pedidos.find(b => b.id === buscar)
    return buscapedido;
}
export function pedidosPendentes()
{
    const pendentes = pedidos.find(a => a.status === "Pendente")
    console.log("Pedidos pendentes")
    return pendentes;
}
export function cancelarPedido(idPed)
{
    if(pedidos.status !== "Cancelado" && pedidos.id === idPed)
    {
        console.log("Pedido cancelado");
        pedidos.status = "Cancelado"
        return pedidos;
    }
    console.log("Pedido ja esta cancelado");
    return pedidos;
}

