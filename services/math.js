import * as compras from "./carrinhoCompras.js"
import * as ped from "./pedido.js";
export function calcularTotal(desconto)
{
 const subTotal = compras.carrinho.reduce((acumulador, a) => {
    return acumulador + a.preco * a.quantidade;
 }, 0);
 if(desconto > 0 && subTotal >= 350)
 {
    console.log("Houve desconto!");
     const total = subTotal - desconto;
     return total;
 }
   const total = subTotal;
    return total;
}
export function calcularFaturamento()
{
const faturamento = ped.pedidos
.filter(a => a.status === "Pago")
.reduce((acumulador, a) => acumulador + a.total, 0);
return faturamento;
}