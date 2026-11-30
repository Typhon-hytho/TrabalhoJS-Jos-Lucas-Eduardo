export function cadastrarPedido() {
    let codigo = Number(prompt("Digite o codigo do pedido:"));

    if (pedidos.some(p => p.codigo === codigo)){
        console.log ("Erro: codigo ja cadastrado!")
        return;
    }

    let cliente = prompt("Digite o nome do cliente:");

    if (cliente === null || cliente.trim() === ""){
        console.log ("Erro: nome invalido!")
        return;
    }

    let valor = Number(prompt("Digite o valor do pedido:"));
    
    if (!Number.isFinite(valor) || valor <= 0){
        console.log("Erro: valor invalido")
        return;
    }

    let pedido = {
        codigo: codigo,
        cliente: cliente.trim(),
        valor: valor,
        entregue: false
    };

    pedidos.push(pedido);

    console.log("Pedido cadastrado com sucesso!")
}
