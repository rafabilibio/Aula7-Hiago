class PedidoController {
    constructor() {
        this.service = new PedidoService();
        this.repository = new PedidoRepository();
        this.email = new this.emailService();
    }

    processar(pedido) {
        const total = this.service.calcularTotal(pedido);

        this.repository.salvar({ ...pedido, total });

        this.email.enviarConfirmacao(pedido);

        return total;
        
    }
}