import { useState, useMemo } from "react";
import { format, eachDayOfInterval, parseISO, isSameDay, getDay } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Check, ChevronsUpDown, X, Search, CalendarDays, ChevronLeft, ChevronRight, MapPin, Clock, Package, ArrowLeft } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Order, mockOrders } from "@/data/mockOrders";
import { toast } from "sonner";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

interface ScheduleModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order;
}

const TIME_SLOTS = [
  "07:00",
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
];

const DAY_NAMES = ["Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];

type ModalStep = "calendar" | "summary";

export function ScheduleModal({ open, onOpenChange, order }: ScheduleModalProps) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  const [selectedOrders, setSelectedOrders] = useState<Order[]>([order]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [step, setStep] = useState<ModalStep>("calendar");

  // Get days within the delivery week (Monday to Saturday only)
  const weekDays = useMemo(() => {
    const start = parseISO(order.semanaEntregaInicio);
    const end = parseISO(order.semanaEntregaFim);
    const allDays = eachDayOfInterval({ start, end });
    // Filter only Monday (1) to Saturday (6)
    return allDays.filter((day) => {
      const dayOfWeek = getDay(day);
      return dayOfWeek >= 1 && dayOfWeek <= 6;
    });
  }, [order.semanaEntregaInicio, order.semanaEntregaFim]);

  // Find other orders with the same delivery week that can be scheduled
  const compatibleOrders = useMemo(() => {
    return mockOrders.filter(
      (o) =>
        o.id !== order.id &&
        o.status === "aguardando_agendamento" &&
        o.semanaEntregaInicio === order.semanaEntregaInicio &&
        o.semanaEntregaFim === order.semanaEntregaFim &&
        !selectedOrders.some((so) => so.id === o.id)
    );
  }, [order, selectedOrders]);

  const handleAddOrder = (orderToAdd: Order) => {
    setSelectedOrders([...selectedOrders, orderToAdd]);
    setDropdownOpen(false);
  };

  const handleRemoveOrder = (orderId: string) => {
    if (orderId === order.id) return; // Can't remove the main order
    setSelectedOrders(selectedOrders.filter((o) => o.id !== orderId));
  };

  const handleTimeSlotClick = (day: Date, time: string) => {
    setSelectedDate(day);
    setSelectedTimeSlot(time);
  };

  const handleGoToSummary = () => {
    if (!selectedDate || !selectedTimeSlot) {
      toast.error("Selecione uma data e horário para continuar");
      return;
    }
    setStep("summary");
  };

  const handleConfirmSchedule = () => {
    if (!selectedDate || !selectedTimeSlot) {
      toast.error("Selecione uma data e horário para continuar");
      return;
    }

    const orderCodes = selectedOrders.map((o) => o.codigo).join(", ");
    toast.success(
      `Agendamento confirmado para ${format(selectedDate, "dd/MM/yyyy", { locale: ptBR })} às ${selectedTimeSlot}`,
      {
        description: `Pedidos: ${orderCodes}`,
      }
    );
    onOpenChange(false);
  };

  const resetState = () => {
    setSelectedDate(null);
    setSelectedTimeSlot(null);
    setSelectedOrders([order]);
    setStep("calendar");
  };

  const isSlotSelected = (day: Date, time: string) => {
    return selectedDate && isSameDay(day, selectedDate) && selectedTimeSlot === time;
  };

  // Simulate some unavailable slots
  const isSlotUnavailable = (day: Date, time: string) => {
    const dayOfWeek = getDay(day);
    return (dayOfWeek === 1 && time === "08:00") || (dayOfWeek === 5 && time === "16:00");
  };

  const today = new Date();

  // Summary Screen
  if (step === "summary" && selectedDate && selectedTimeSlot) {
    return (
      <Dialog
        open={open}
        onOpenChange={(isOpen) => {
          if (!isOpen) resetState();
          onOpenChange(isOpen);
        }}
      >
        <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden flex flex-col">
          {/* Header */}
          <div className="flex items-center gap-3 px-6 py-4 border-b bg-card">
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8" 
              onClick={() => setStep("calendar")}
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h2 className="text-lg font-semibold">Resumo do Agendamento</h2>
              <p className="text-sm text-muted-foreground">Confira os dados antes de confirmar</p>
            </div>
          </div>

          {/* Summary Content */}
          <div className="flex-1 p-6 space-y-6">
            {/* Delivery Location */}
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground mb-1">Local de Entrega</p>
                <p className="font-semibold">{order.localEntrega.nome}</p>
                <p className="text-sm text-muted-foreground">{order.localEntrega.endereco}</p>
              </div>
            </div>

            <Separator />

            {/* Date and Time */}
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground mb-1">Data e Horário</p>
                <p className="font-semibold capitalize">
                  {format(selectedDate, "EEEE, dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                </p>
                <p className="text-sm text-muted-foreground">às {selectedTimeSlot}</p>
              </div>
            </div>

            <Separator />

            {/* Orders */}
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Package className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground mb-2">
                  Pedidos ({selectedOrders.length})
                </p>
                <div className="space-y-2">
                  {selectedOrders.map((o) => (
                    <div 
                      key={o.id} 
                      className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                    >
                      <div>
                        <p className="font-medium">{o.codigo}</p>
                        <p className="text-sm text-muted-foreground">{o.comprador}</p>
                      </div>
                      {o.notaFiscal && (
                        <Badge variant="outline" className="text-xs">
                          {o.notaFiscal}
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-6 py-4 border-t bg-muted/30">
            <Button variant="outline" onClick={() => setStep("calendar")}>
              Voltar
            </Button>
            <Button onClick={handleConfirmSchedule} className="gap-2">
              <Check className="h-4 w-4" />
              Confirmar Agendamento
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  // Calendar Screen
  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) resetState();
        onOpenChange(isOpen);
      }}
    >
      <DialogContent className="sm:max-w-[95vw] max-w-[1200px] h-[85vh] p-0 overflow-hidden flex flex-col">
        {/* Header - Teams Style */}
        <div className="flex items-center justify-between px-4 py-3 border-b bg-card">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="text-muted-foreground">
              <CalendarDays className="h-4 w-4 mr-2" />
              Hoje
            </Button>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <h2 className="text-lg font-semibold">
              {format(parseISO(order.semanaEntregaInicio), "MMMM 'de' yyyy", { locale: ptBR })}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              Semana {order.semanaEntrega}
            </Badge>
          </div>
        </div>

        {/* Delivery Location */}
        <div className="px-4 py-3 border-b bg-muted/20">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <MapPin className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="font-medium text-sm">{order.localEntrega.nome}</p>
              <p className="text-xs text-muted-foreground">{order.localEntrega.endereco}</p>
            </div>
          </div>
        </div>

        {/* Orders Selection Bar */}
        <div className="px-4 py-3 border-b bg-muted/30 flex items-center gap-4 flex-wrap">
          <span className="text-sm font-medium text-muted-foreground">Pedidos:</span>
          <div className="flex flex-wrap gap-2 flex-1">
            {selectedOrders.map((o) => (
              <Badge
                key={o.id}
                variant="secondary"
                className="pl-3 pr-1 py-1.5 flex items-center gap-1"
              >
                {o.codigo}
                {o.id !== order.id && (
                  <button
                    onClick={() => handleRemoveOrder(o.id)}
                    className="ml-1 hover:bg-muted rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </Badge>
            ))}
          </div>

          {/* Add more orders dropdown */}
          <Popover open={dropdownOpen} onOpenChange={setDropdownOpen}>
            <PopoverTrigger asChild>
              <Button variant="default" size="sm" className="gap-2">
                <Search className="h-4 w-4" />
                Adicionar pedidos à entrega
                <ChevronsUpDown className="h-3 w-3 opacity-70" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[320px] p-0 bg-popover border shadow-lg z-50" align="end">
              <Command>
                <CommandInput placeholder="Buscar por código do pedido..." />
                <CommandList>
                  {compatibleOrders.length === 0 ? (
                    <CommandEmpty>
                      <div className="py-4 text-center">
                        <p className="text-sm text-muted-foreground">Nenhum pedido compatível encontrado.</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Apenas pedidos com a mesma semana de entrega e status "Aguardando Agendamento" podem ser adicionados.
                        </p>
                      </div>
                    </CommandEmpty>
                  ) : (
                    <CommandGroup heading="Pedidos disponíveis para agrupar">
                      {compatibleOrders.map((o) => (
                        <CommandItem
                          key={o.id}
                          value={o.codigo}
                          onSelect={() => handleAddOrder(o)}
                          className="cursor-pointer"
                        >
                          <div className="flex flex-col">
                            <span className="font-medium">{o.codigo}</span>
                            <span className="text-xs text-muted-foreground">
                              {o.comprador}
                            </span>
                          </div>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  )}
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>

        {/* Calendar Grid - Teams Style */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Days Header */}
          <div className="grid grid-cols-[60px_repeat(6,1fr)] border-b bg-card">
            <div className="border-r" /> {/* Empty corner cell */}
            {weekDays.map((day, index) => {
              const isToday = isSameDay(day, today);
              const dayNumber = format(day, "d");
              
              return (
                <div
                  key={day.toISOString()}
                  className={cn(
                    "px-2 py-3 text-center border-r last:border-r-0",
                    isToday && "bg-primary/5"
                  )}
                >
                  <div className={cn(
                    "text-2xl font-semibold",
                    isToday ? "text-primary" : "text-foreground"
                  )}>
                    {dayNumber}
                  </div>
                  <div className={cn(
                    "text-xs",
                    isToday ? "text-primary" : "text-muted-foreground"
                  )}>
                    {DAY_NAMES[index]}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Time Grid */}
          <ScrollArea className="flex-1">
            <div className="grid grid-cols-[60px_repeat(6,1fr)]">
              {TIME_SLOTS.map((time) => (
                <div key={time} className="contents">
                  {/* Time Label */}
                  <div className="h-16 border-r border-b flex items-start justify-end pr-2 pt-1">
                    <span className="text-xs text-muted-foreground">{time}</span>
                  </div>
                  
                  {/* Day Cells */}
                  {weekDays.map((day) => {
                    const isSelected = isSlotSelected(day, time);
                    const isUnavailable = isSlotUnavailable(day, time);
                    const isToday = isSameDay(day, today);

                    return (
                      <div
                        key={`${day.toISOString()}-${time}`}
                        onClick={() => !isUnavailable && handleTimeSlotClick(day, time)}
                        className={cn(
                          "h-16 border-r border-b last:border-r-0 cursor-pointer transition-colors relative",
                          isToday && "bg-primary/5",
                          isUnavailable 
                            ? "bg-muted/50 cursor-not-allowed" 
                            : "hover:bg-accent/50",
                          isSelected && "bg-primary/20"
                        )}
                      >
                        {isSelected && (
                          <div className="absolute inset-1 bg-primary rounded-md flex items-center justify-center">
                            <span className="text-xs font-medium text-primary-foreground">
                              Entrega agendada
                            </span>
                          </div>
                        )}
                        {isUnavailable && !isSelected && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-xs text-muted-foreground">Indisponível</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-4 py-3 border-t bg-card">
          <div className="text-sm text-muted-foreground">
            {selectedDate && selectedTimeSlot ? (
              <span>
                Selecionado: <strong>{format(selectedDate, "EEEE, dd/MM", { locale: ptBR })}</strong> às <strong>{selectedTimeSlot}</strong>
              </span>
            ) : (
              <span>Clique em um horário no calendário para agendar</span>
            )}
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button
              onClick={handleGoToSummary}
              disabled={!selectedDate || !selectedTimeSlot}
            >
              Continuar
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
