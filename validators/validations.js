export function validarNome(nome)
{
    const erros = [];
        if(typeof nome !== "string" || nome.trim() === ""|| nome.length <= 0)
        {
            erros.push("Nome Invalido");
        }
    return erros;
}
export function validarEmail(email)
{
    const erros = [];
        if(typeof email !== "string" || email.length <= 3 || email.trim() === "")
        {
            erros.push("Formato invalido");
            return erros;
        }
        const emailNormalizado = email.trim();
        const formatoBasico = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNormalizado);
        if(!formatoBasico)
        {
            erros.push("email invalido");
        }
    return erros;
}
export function validarId(id)
{
        if(typeof id !== "number" || !Number.isInteger(id) || id <= 0)
        {
            return false;
        }
    return true;
}