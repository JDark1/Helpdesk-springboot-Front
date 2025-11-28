export interface Chamado {
    id: any;
    dataAbertura: string;
    dataFechamento: string;
    prioridade: string; // BAIXA, MEDIA, ALTA
    status: string;     // ABERTO, ANDAMENTO, ENCERRADO
    titulo: string;
    observacoes: string;
    tecnico: number;      // ID do técnico
    cliente: number;      // ID do cliente
    nomeTecnico: string;
    nomeCliente: string;
}