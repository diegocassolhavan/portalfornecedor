import { useState } from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Printer, CalendarClock, FileText, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Order } from "@/data/mockOrders";
import { OrderStatusBadge } from "./OrderStatusBadge";
import { ScheduleModal } from "./ScheduleModal";
import { LabelPrintModal } from "./LabelPrintModal";
import { toast } from "sonner";

interface OrdersTableProps {
  orders: Order[];
}

export function OrdersTable({ orders }: OrdersTableProps) {
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [labelModalOpen, setLabelModalOpen] = useState(false);
  const [selectedOrderForLabels, setSelectedOrderForLabels] = useState<Order | null>(null);

  const handlePrintLabels = (order: Order) => {
    setSelectedOrderForLabels(order);
    setLabelModalOpen(true);
  };

  const handleSchedule = (order: Order) => {
    setSelectedOrder(order);
    setScheduleModalOpen(true);
  };

  const formatDate = (dateString: string) => {
    return format(new Date(dateString), "dd/MM/yyyy", { locale: ptBR });
  };

  const formatWeek = (order: Order) => {
    return `${order.semanaEntrega} - ${formatDate(order.semanaEntregaInicio)} a ${formatDate(order.semanaEntregaFim)}`;
  };

  if (orders.length === 0) {
    return (
      <div className="bg-card rounded-xl border border-border p-12 text-center">
        <p className="text-muted-foreground">
          Nenhum pedido encontrado. Ajuste os filtros e tente novamente.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="font-semibold">Código</TableHead>
            <TableHead className="font-semibold">Comprador</TableHead>
            <TableHead className="font-semibold">Emissão</TableHead>
            <TableHead className="font-semibold">Semana de Entrega</TableHead>
            <TableHead className="font-semibold">Nota Fiscal</TableHead>
            <TableHead className="font-semibold">Status</TableHead>
            <TableHead className="font-semibold text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id} className="hover:bg-muted/30">
              <TableCell className="font-medium">{order.codigo}</TableCell>
              <TableCell>{order.comprador}</TableCell>
              <TableCell>{formatDate(order.dataEmissao)}</TableCell>
              <TableCell className="text-sm">{formatWeek(order)}</TableCell>
              <TableCell>
                {order.notaFiscal || (
                  <span className="text-muted-foreground italic">Sem nota</span>
                )}
              </TableCell>
              <TableCell>
                <OrderStatusBadge status={order.status} />
              </TableCell>
              <TableCell>
                <div className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePrintLabels(order)}
                    className="gap-1.5"
                  >
                    <Printer className="h-4 w-4" />
                    <span className="hidden lg:inline">Etiquetas</span>
                  </Button>
                  {order.status === "aguardando_agendamento" && (
                    <Button
                      size="sm"
                      onClick={() => handleSchedule(order)}
                      className="gap-1.5"
                    >
                      <CalendarClock className="h-4 w-4" />
                      <span className="hidden lg:inline">Agendar</span>
                    </Button>
                  )}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm" className="gap-1.5">
                        <FileText className="h-4 w-4" />
                        <span className="hidden lg:inline">Arquivos</span>
                        <ChevronDown className="h-3 w-3" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-popover">
                      <DropdownMenuItem onClick={() => toast.info(`Ordem de compra - ${order.codigo}`)}>
                        Ordem de compra
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => toast.info(`Arquivo de integração - ${order.codigo}`)}>
                        Arquivo de integração
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => toast.info(`Tag de precificação - ${order.codigo}`)}>
                        Tag de precificação
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => toast.info(`Relatório de Precificação - ${order.codigo}`)}>
                        Relatório de Precificação
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {selectedOrder && (
        <ScheduleModal
          open={scheduleModalOpen}
          onOpenChange={setScheduleModalOpen}
          order={selectedOrder}
        />
      )}

      {selectedOrderForLabels && (
        <LabelPrintModal
          open={labelModalOpen}
          onOpenChange={setLabelModalOpen}
          order={selectedOrderForLabels}
        />
      )}
    </div>
  );
}
