export function buscarPedido(codigo) {
    let codigo = Number(prompt("Digite o código do pedido:"));

    let pedido = pedidos.find(p => p.codigo === codigo);

    if(pedido === undefined){
        console.log("Pedido não encontrado!");
        return;
    }

    console.log("Código:" + pedido.codigo);
    console.log("Cliente:" + pedido.cliente);
    console.log("Valor: R$" + pedido.valor.toFixed(2));
    console.log("Situaçao:" + (pedindo.entregue ? "Entregue" : "Pendente"));
}

export function entregarPedido(codigo) {
    let codigo = Number(prompt("Digite o código do pedido:"));

    let pedido = pedidos.find(p=> p.codigo === codigo);

    if (pedido === undefined){
        console.log("Pedido não encontrado!");
        return;
    }

    if(pedido.entregue === true){
        console.log("Esse pedido já foi entregue!");
        return;
    }

    pedido.entregue = true

    console.log("Pedido marcado como entregue!");
}
