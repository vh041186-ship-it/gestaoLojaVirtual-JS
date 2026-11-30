import * as valid from "../validators/validations.js";
export function buscarCliente(buscar, idCliente)
{ 
    const erros = [];
    if(!valid.validarId(idCliente))
    {
        erros.push = ("Nao encontrado ou id invalido");
        return erros;
    }
    console.log("Cliente encontrado");
      const busca = buscar.clientes.find(b => b.id === idCliente)
      const {id, ...publico} = busca;
        return publico;
}
export function dadosPublicos(publicos)
{
    const dadosPublicos = publicos.clientes.map(a => {
        return{
            nome: a.nome,
            email: a.email
        }
    })
    return dadosPublicos;
}
