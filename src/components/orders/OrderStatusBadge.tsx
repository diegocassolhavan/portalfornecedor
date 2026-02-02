import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { OrderStatus, statusLabels } from "@/data/mockOrders";

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

const statusStyles: Record<OrderStatus, string> = {
  aguardando: "bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-100",
  aguardando_aceite: "bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-100",
  aguardando_agendamento: "bg-orange-100 text-orange-800 border-orange-200 hover:bg-orange-100",
  aguardando_entrega: "bg-purple-100 text-purple-800 border-purple-200 hover:bg-purple-100",
  concluida: "bg-green-100 text-green-800 border-green-200 hover:bg-green-100",
};

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn("font-medium", statusStyles[status])}
    >
      {statusLabels[status]}
    </Badge>
  );
}
