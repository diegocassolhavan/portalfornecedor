import { useState, useMemo } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { OrderFilters, OrderFiltersValues } from "@/components/orders/OrderFilters";
import { OrdersTable } from "@/components/orders/OrdersTable";
import { mockOrders, Order } from "@/data/mockOrders";
import { isWithinInterval, parseISO } from "date-fns";

export default function Pedidos() {
  const [filteredOrders, setFilteredOrders] = useState<Order[]>(mockOrders);

  const handleSearch = (filters: OrderFiltersValues) => {
    let results = [...mockOrders];

    // Filtrar por código
    if (filters.codigo) {
      results = results.filter((order) =>
        order.codigo.toLowerCase().includes(filters.codigo.toLowerCase())
      );
    }

    // Filtrar por nota fiscal
    if (filters.notaFiscal) {
      results = results.filter(
        (order) =>
          order.notaFiscal &&
          order.notaFiscal.toLowerCase().includes(filters.notaFiscal.toLowerCase())
      );
    }

    // Filtrar por comprador
    if (filters.comprador && filters.comprador !== "todos") {
      results = results.filter((order) => order.comprador === filters.comprador);
    }

    // Filtrar por período de emissão
    if (filters.emissaoInicio || filters.emissaoFim) {
      results = results.filter((order) => {
        const orderDate = parseISO(order.dataEmissao);
        
        if (filters.emissaoInicio && filters.emissaoFim) {
          return isWithinInterval(orderDate, {
            start: filters.emissaoInicio,
            end: filters.emissaoFim,
          });
        }
        
        if (filters.emissaoInicio) {
          return orderDate >= filters.emissaoInicio;
        }
        
        if (filters.emissaoFim) {
          return orderDate <= filters.emissaoFim;
        }
        
        return true;
      });
    }

    // Filtrar por período de entrega
    if (filters.entregaInicio || filters.entregaFim) {
      results = results.filter((order) => {
        const entregaInicio = parseISO(order.semanaEntregaInicio);
        const entregaFim = parseISO(order.semanaEntregaFim);
        
        if (filters.entregaInicio && filters.entregaFim) {
          // Verifica se há sobreposição entre os períodos
          return entregaFim >= filters.entregaInicio && entregaInicio <= filters.entregaFim;
        }
        
        if (filters.entregaInicio) {
          return entregaFim >= filters.entregaInicio;
        }
        
        if (filters.entregaFim) {
          return entregaInicio <= filters.entregaFim;
        }
        
        return true;
      });
    }

    setFilteredOrders(results);
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Pedidos</h1>
          <p className="text-muted-foreground mt-1">
            Gerencie e acompanhe seus pedidos
          </p>
        </div>

        <OrderFilters onSearch={handleSearch} />

        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {filteredOrders.length} pedido(s) encontrado(s)
          </p>
        </div>

        <OrdersTable orders={filteredOrders} />
      </div>
    </AppLayout>
  );
}
