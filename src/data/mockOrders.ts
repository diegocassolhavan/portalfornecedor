export type OrderStatus = 
  | 'aguardando' 
  | 'aguardando_aceite' 
  | 'aguardando_agendamento' 
  | 'aguardando_entrega' 
  | 'concluida';

export interface DeliveryLocation {
  nome: string;
  endereco: string;
}

export interface OrderProduct {
  id: string;
  codigoProduto: string;
  nomeProduto: string;
  nomeVariacao: string;
  quantidade: number;
}

export const deliveryLocations: DeliveryLocation[] = [
  {
    nome: 'Centro de Distribuição Havan',
    endereco: 'BR-101, 1019 - São Cristóvão, Barra Velha - SC, 88390-000',
  },
  {
    nome: 'Loja Havan Brusque',
    endereco: 'Rod. Antônio Heil, 200 - Centro 2, Brusque - SC, 88353-100',
  },
];

export interface Order {
  id: string;
  codigo: string;
  comprador: string;
  dataEmissao: string;
  semanaEntrega: string;
  semanaEntregaInicio: string;
  semanaEntregaFim: string;
  notaFiscal: string | null;
  status: OrderStatus;
  localEntrega: DeliveryLocation;
  produtos: OrderProduct[];
}

// Mock products pool to assign to orders
const mockProducts: OrderProduct[][] = [
  [
    { id: 'p1', codigoProduto: 'CAM-001', nomeProduto: 'Camiseta Básica', nomeVariacao: 'Azul M', quantidade: 50 },
    { id: 'p2', codigoProduto: 'CAM-002', nomeProduto: 'Camiseta Básica', nomeVariacao: 'Branca G', quantidade: 30 },
    { id: 'p3', codigoProduto: 'CAL-001', nomeProduto: 'Calça Jeans', nomeVariacao: '42 Escura', quantidade: 25 },
  ],
  [
    { id: 'p4', codigoProduto: 'TEN-001', nomeProduto: 'Tênis Esportivo', nomeVariacao: 'Preto 40', quantidade: 15 },
    { id: 'p5', codigoProduto: 'TEN-002', nomeProduto: 'Tênis Esportivo', nomeVariacao: 'Branco 42', quantidade: 20 },
    { id: 'p6', codigoProduto: 'MEI-001', nomeProduto: 'Meia Kit 3 Pares', nomeVariacao: 'Branca', quantidade: 100 },
    { id: 'p7', codigoProduto: 'BON-001', nomeProduto: 'Boné Aba Reta', nomeVariacao: 'Preto', quantidade: 40 },
  ],
  [
    { id: 'p8', codigoProduto: 'JAQ-001', nomeProduto: 'Jaqueta Corta Vento', nomeVariacao: 'Verde P', quantidade: 12 },
    { id: 'p9', codigoProduto: 'JAQ-002', nomeProduto: 'Jaqueta Corta Vento', nomeVariacao: 'Azul M', quantidade: 18 },
  ],
  [
    { id: 'p10', codigoProduto: 'VES-001', nomeProduto: 'Vestido Floral', nomeVariacao: 'Rosa P', quantidade: 35 },
    { id: 'p11', codigoProduto: 'VES-002', nomeProduto: 'Vestido Floral', nomeVariacao: 'Azul M', quantidade: 28 },
    { id: 'p12', codigoProduto: 'SAI-001', nomeProduto: 'Saia Midi', nomeVariacao: 'Preta G', quantidade: 22 },
    { id: 'p13', codigoProduto: 'BLU-001', nomeProduto: 'Blusa Cropped', nomeVariacao: 'Branca P', quantidade: 45 },
    { id: 'p14', codigoProduto: 'BLU-002', nomeProduto: 'Blusa Cropped', nomeVariacao: 'Preta M', quantidade: 38 },
  ],
];

export const compradores = [
  'João Silva',
  'Maria Santos',
  'Pedro Oliveira',
  'Ana Costa',
  'Carlos Ferreira',
];

export const mockOrders: Order[] = [
  {
    id: '1',
    codigo: '2026-12345',
    comprador: 'João Silva',
    dataEmissao: '2026-01-10',
    semanaEntrega: '03',
    semanaEntregaInicio: '2026-01-13',
    semanaEntregaFim: '2026-01-19',
    notaFiscal: 'NF-001234',
    status: 'concluida',
    localEntrega: deliveryLocations[0],
    produtos: mockProducts[0],
  },
  {
    id: '2',
    codigo: '2026-12346',
    comprador: 'Maria Santos',
    dataEmissao: '2026-01-12',
    semanaEntrega: '04',
    semanaEntregaInicio: '2026-01-20',
    semanaEntregaFim: '2026-01-26',
    notaFiscal: 'NF-001235',
    status: 'aguardando_entrega',
    localEntrega: deliveryLocations[1],
    produtos: mockProducts[1],
  },
  {
    id: '3',
    codigo: '2026-12347',
    comprador: 'Pedro Oliveira',
    dataEmissao: '2026-01-14',
    semanaEntrega: '05',
    semanaEntregaInicio: '2026-01-27',
    semanaEntregaFim: '2026-02-02',
    notaFiscal: 'NF-001236',
    status: 'aguardando_agendamento',
    localEntrega: deliveryLocations[0],
    produtos: mockProducts[2],
  },
  {
    id: '16',
    codigo: '2026-12360',
    comprador: 'João Silva',
    dataEmissao: '2026-01-14',
    semanaEntrega: '05',
    semanaEntregaInicio: '2026-01-27',
    semanaEntregaFim: '2026-02-02',
    notaFiscal: 'NF-001250',
    status: 'aguardando_agendamento',
    localEntrega: deliveryLocations[0],
    produtos: mockProducts[3],
  },
  {
    id: '17',
    codigo: '2026-12361',
    comprador: 'Ana Costa',
    dataEmissao: '2026-01-15',
    semanaEntrega: '05',
    semanaEntregaInicio: '2026-01-27',
    semanaEntregaFim: '2026-02-02',
    notaFiscal: 'NF-001251',
    status: 'aguardando_agendamento',
    localEntrega: deliveryLocations[0],
    produtos: mockProducts[0],
  },
  {
    id: '18',
    codigo: '2026-12362',
    comprador: 'Carlos Ferreira',
    dataEmissao: '2026-01-15',
    semanaEntrega: '05',
    semanaEntregaInicio: '2026-01-27',
    semanaEntregaFim: '2026-02-02',
    notaFiscal: 'NF-001252',
    status: 'aguardando_agendamento',
    localEntrega: deliveryLocations[0],
    produtos: mockProducts[1],
  },
  {
    id: '4',
    codigo: '2026-12348',
    comprador: 'Ana Costa',
    dataEmissao: '2026-01-15',
    semanaEntrega: '05',
    semanaEntregaInicio: '2026-01-27',
    semanaEntregaFim: '2026-02-02',
    notaFiscal: null,
    status: 'aguardando',
    localEntrega: deliveryLocations[0],
    produtos: mockProducts[2],
  },
  {
    id: '5',
    codigo: '2026-12349',
    comprador: 'Carlos Ferreira',
    dataEmissao: '2026-01-16',
    semanaEntrega: '06',
    semanaEntregaInicio: '2026-02-03',
    semanaEntregaFim: '2026-02-09',
    notaFiscal: 'NF-001237',
    status: 'aguardando_aceite',
    localEntrega: deliveryLocations[1],
    produtos: mockProducts[3],
  },
  {
    id: '6',
    codigo: '2026-12350',
    comprador: 'João Silva',
    dataEmissao: '2026-01-17',
    semanaEntrega: '06',
    semanaEntregaInicio: '2026-02-03',
    semanaEntregaFim: '2026-02-09',
    notaFiscal: null,
    status: 'aguardando',
    localEntrega: deliveryLocations[1],
    produtos: mockProducts[0],
  },
  {
    id: '7',
    codigo: '2026-12351',
    comprador: 'Maria Santos',
    dataEmissao: '2026-01-18',
    semanaEntrega: '07',
    semanaEntregaInicio: '2026-02-10',
    semanaEntregaFim: '2026-02-16',
    notaFiscal: 'NF-001238',
    status: 'aguardando_agendamento',
    localEntrega: deliveryLocations[0],
    produtos: mockProducts[1],
  },
  {
    id: '8',
    codigo: '2026-12352',
    comprador: 'Pedro Oliveira',
    dataEmissao: '2026-01-19',
    semanaEntrega: '07',
    semanaEntregaInicio: '2026-02-10',
    semanaEntregaFim: '2026-02-16',
    notaFiscal: 'NF-001239',
    status: 'concluida',
    localEntrega: deliveryLocations[0],
    produtos: mockProducts[2],
  },
  {
    id: '9',
    codigo: '2026-12353',
    comprador: 'Ana Costa',
    dataEmissao: '2026-01-20',
    semanaEntrega: '08',
    semanaEntregaInicio: '2026-02-17',
    semanaEntregaFim: '2026-02-23',
    notaFiscal: null,
    status: 'aguardando',
    localEntrega: deliveryLocations[1],
    produtos: mockProducts[3],
  },
  {
    id: '10',
    codigo: '2026-12354',
    comprador: 'Carlos Ferreira',
    dataEmissao: '2026-01-21',
    semanaEntrega: '08',
    semanaEntregaInicio: '2026-02-17',
    semanaEntregaFim: '2026-02-23',
    notaFiscal: 'NF-001240',
    status: 'aguardando_entrega',
    localEntrega: deliveryLocations[1],
    produtos: mockProducts[0],
  },
  {
    id: '11',
    codigo: '2026-12355',
    comprador: 'João Silva',
    dataEmissao: '2026-01-22',
    semanaEntrega: '09',
    semanaEntregaInicio: '2026-02-24',
    semanaEntregaFim: '2026-03-02',
    notaFiscal: 'NF-001241',
    status: 'aguardando_aceite',
    localEntrega: deliveryLocations[0],
    produtos: mockProducts[1],
  },
  {
    id: '12',
    codigo: '2026-12356',
    comprador: 'Maria Santos',
    dataEmissao: '2026-01-23',
    semanaEntrega: '09',
    semanaEntregaInicio: '2026-02-24',
    semanaEntregaFim: '2026-03-02',
    notaFiscal: 'NF-001242',
    status: 'aguardando_agendamento',
    localEntrega: deliveryLocations[0],
    produtos: mockProducts[2],
  },
  {
    id: '13',
    codigo: '2026-12357',
    comprador: 'Pedro Oliveira',
    dataEmissao: '2026-01-24',
    semanaEntrega: '10',
    semanaEntregaInicio: '2026-03-03',
    semanaEntregaFim: '2026-03-09',
    notaFiscal: null,
    status: 'aguardando',
    localEntrega: deliveryLocations[1],
    produtos: mockProducts[3],
  },
  {
    id: '14',
    codigo: '2026-12358',
    comprador: 'Ana Costa',
    dataEmissao: '2026-01-25',
    semanaEntrega: '10',
    semanaEntregaInicio: '2026-03-03',
    semanaEntregaFim: '2026-03-09',
    notaFiscal: 'NF-001243',
    status: 'concluida',
    localEntrega: deliveryLocations[1],
    produtos: mockProducts[0],
  },
  {
    id: '15',
    codigo: '2026-12359',
    comprador: 'Carlos Ferreira',
    dataEmissao: '2026-01-26',
    semanaEntrega: '11',
    semanaEntregaInicio: '2026-03-10',
    semanaEntregaFim: '2026-03-16',
    notaFiscal: 'NF-001244',
    status: 'aguardando_agendamento',
    localEntrega: deliveryLocations[0],
    produtos: mockProducts[1],
  },
];

export const statusLabels: Record<OrderStatus, string> = {
  aguardando: 'Aguardando',
  aguardando_aceite: 'Aguardando Aceite',
  aguardando_agendamento: 'Aguardando Agendamento',
  aguardando_entrega: 'Aguardando Entrega',
  concluida: 'Concluída',
};
