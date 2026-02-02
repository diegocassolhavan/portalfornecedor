import { useState } from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CalendarIcon, Search, FileSpreadsheet } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { compradores } from "@/data/mockOrders";
import { toast } from "sonner";

export interface OrderFiltersValues {
  codigo: string;
  entregaInicio: Date | undefined;
  entregaFim: Date | undefined;
  emissaoInicio: Date | undefined;
  emissaoFim: Date | undefined;
  notaFiscal: string;
  comprador: string;
}

interface OrderFiltersProps {
  onSearch: (filters: OrderFiltersValues) => void;
}

export function OrderFilters({ onSearch }: OrderFiltersProps) {
  const [filters, setFilters] = useState<OrderFiltersValues>({
    codigo: "",
    entregaInicio: undefined,
    entregaFim: undefined,
    emissaoInicio: undefined,
    emissaoFim: undefined,
    notaFiscal: "",
    comprador: "",
  });

  const handleSearch = () => {
    onSearch(filters);
  };

  const handleExportExcel = () => {
    toast.info("Funcionalidade de exportação em desenvolvimento");
  };

  const updateFilter = <K extends keyof OrderFiltersValues>(
    key: K,
    value: OrderFiltersValues[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 space-y-6">
      <h2 className="text-lg font-semibold text-foreground">Filtros</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Código do Pedido */}
        <div className="space-y-2">
          <Label htmlFor="codigo" className="text-sm font-medium">
            Código do Pedido
          </Label>
          <Input
            id="codigo"
            placeholder="Ex: 2026-12345"
            value={filters.codigo}
            onChange={(e) => updateFilter("codigo", e.target.value)}
          />
        </div>

        {/* Período de Entrega */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Período de Entrega</Label>
          <div className="flex gap-2">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "flex-1 justify-start text-left font-normal",
                    !filters.entregaInicio && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {filters.entregaInicio
                    ? format(filters.entregaInicio, "dd/MM/yyyy", { locale: ptBR })
                    : "Início"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={filters.entregaInicio}
                  onSelect={(date) => updateFilter("entregaInicio", date)}
                  initialFocus
                  className="pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "flex-1 justify-start text-left font-normal",
                    !filters.entregaFim && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {filters.entregaFim
                    ? format(filters.entregaFim, "dd/MM/yyyy", { locale: ptBR })
                    : "Fim"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={filters.entregaFim}
                  onSelect={(date) => updateFilter("entregaFim", date)}
                  initialFocus
                  className="pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {/* Período de Emissão */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Período de Emissão</Label>
          <div className="flex gap-2">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "flex-1 justify-start text-left font-normal",
                    !filters.emissaoInicio && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {filters.emissaoInicio
                    ? format(filters.emissaoInicio, "dd/MM/yyyy", { locale: ptBR })
                    : "Início"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={filters.emissaoInicio}
                  onSelect={(date) => updateFilter("emissaoInicio", date)}
                  initialFocus
                  className="pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "flex-1 justify-start text-left font-normal",
                    !filters.emissaoFim && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {filters.emissaoFim
                    ? format(filters.emissaoFim, "dd/MM/yyyy", { locale: ptBR })
                    : "Fim"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={filters.emissaoFim}
                  onSelect={(date) => updateFilter("emissaoFim", date)}
                  initialFocus
                  className="pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {/* Nota Fiscal */}
        <div className="space-y-2">
          <Label htmlFor="notaFiscal" className="text-sm font-medium">
            Nota Fiscal
          </Label>
          <Input
            id="notaFiscal"
            placeholder="Ex: NF-001234"
            value={filters.notaFiscal}
            onChange={(e) => updateFilter("notaFiscal", e.target.value)}
          />
        </div>

        {/* Comprador */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Comprador</Label>
          <Select
            value={filters.comprador}
            onValueChange={(value) => updateFilter("comprador", value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecione um comprador" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos</SelectItem>
              {compradores.map((comprador) => (
                <SelectItem key={comprador} value={comprador}>
                  {comprador}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Botões de Ação */}
      <div className="flex flex-wrap gap-3 pt-2">
        <Button onClick={handleSearch} className="gap-2">
          <Search className="h-4 w-4" />
          Buscar
        </Button>
        <Button variant="outline" onClick={handleExportExcel} className="gap-2">
          <FileSpreadsheet className="h-4 w-4" />
          Gerar Excel
        </Button>
      </div>
    </div>
  );
}
