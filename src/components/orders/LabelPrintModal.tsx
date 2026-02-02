import { useState, useEffect } from "react";
import { Printer, Check, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Order, OrderProduct } from "@/data/mockOrders";

type LabelType = "produto" | "sorter" | "rfid";
type ModalStep = "selection" | "printing";

interface ProductSelection {
  product: OrderProduct;
  labelCount: number;
}

interface PrintProgress {
  product: OrderProduct;
  total: number;
  printed: number;
}

interface LabelPrintModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order;
}

export function LabelPrintModal({ open, onOpenChange, order }: LabelPrintModalProps) {
  const [step, setStep] = useState<ModalStep>("selection");
  const [labelType, setLabelType] = useState<LabelType>("produto");
  const [selectedProducts, setSelectedProducts] = useState<Map<string, ProductSelection>>(new Map());
  const [printProgress, setPrintProgress] = useState<PrintProgress[]>([]);

  // Reset state when modal opens/closes
  useEffect(() => {
    if (open) {
      setStep("selection");
      setLabelType("produto");
      setSelectedProducts(new Map());
      setPrintProgress([]);
    }
  }, [open]);

  const handleProductSelect = (product: OrderProduct, checked: boolean) => {
    const newSelection = new Map(selectedProducts);
    if (checked) {
      newSelection.set(product.id, { product, labelCount: product.quantidade });
    } else {
      newSelection.delete(product.id);
    }
    setSelectedProducts(newSelection);
  };

  const handleLabelCountChange = (productId: string, count: number) => {
    const selection = selectedProducts.get(productId);
    if (selection) {
      const newSelection = new Map(selectedProducts);
      newSelection.set(productId, { ...selection, labelCount: Math.max(1, count) });
      setSelectedProducts(newSelection);
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const newSelection = new Map<string, ProductSelection>();
      order.produtos.forEach((product) => {
        newSelection.set(product.id, { product, labelCount: product.quantidade });
      });
      setSelectedProducts(newSelection);
    } else {
      setSelectedProducts(new Map());
    }
  };

  const isAllSelected = order.produtos.length > 0 && selectedProducts.size === order.produtos.length;
  const hasSelection = selectedProducts.size > 0;

  const handlePrint = () => {
    // Initialize print progress
    const progress: PrintProgress[] = Array.from(selectedProducts.values()).map((sel) => ({
      product: sel.product,
      total: sel.labelCount,
      printed: 0,
    }));
    setPrintProgress(progress);
    setStep("printing");
  };

  // Simulate printing progress
  useEffect(() => {
    if (step !== "printing" || printProgress.length === 0) return;

    const allDone = printProgress.every((p) => p.printed >= p.total);
    if (allDone) return;

    const interval = setInterval(() => {
      setPrintProgress((prev) => {
        const updated = [...prev];
        // Find first incomplete item and increment
        for (let i = 0; i < updated.length; i++) {
          if (updated[i].printed < updated[i].total) {
            const increment = Math.min(
              Math.ceil(updated[i].total * 0.2), // 20% at a time
              updated[i].total - updated[i].printed
            );
            updated[i] = { ...updated[i], printed: updated[i].printed + increment };
            break;
          }
        }
        return updated;
      });
    }, 500);

    return () => clearInterval(interval);
  }, [step, printProgress]);

  const allPrintingDone = step === "printing" && printProgress.every((p) => p.printed >= p.total);

  const getLabelTypeName = () => {
    switch (labelType) {
      case "produto": return "Etiqueta do Produto";
      case "sorter": return "Etiqueta do Sorter";
      case "rfid": return "Etiqueta RFID";
    }
  };

  const handleClose = () => {
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        {step === "selection" ? (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Printer className="h-5 w-5" />
                Impressão de Etiquetas - Pedido {order.codigo}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-6 py-4">
              {/* Label Type Selection */}
              <div className="space-y-3">
                <Label className="text-base font-semibold">Tipo de Etiqueta</Label>
                <RadioGroup
                  value={labelType}
                  onValueChange={(value) => setLabelType(value as LabelType)}
                  className="flex flex-wrap gap-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="produto" id="produto" />
                    <Label htmlFor="produto" className="cursor-pointer">Etiqueta do Produto</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="sorter" id="sorter" />
                    <Label htmlFor="sorter" className="cursor-pointer">Etiqueta do Sorter</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="rfid" id="rfid" />
                    <Label htmlFor="rfid" className="cursor-pointer">Etiqueta RFID</Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Products Table */}
              <div className="space-y-3">
                <Label className="text-base font-semibold">Produtos do Pedido</Label>
                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead className="w-12">
                          <Checkbox
                            checked={isAllSelected}
                            onCheckedChange={handleSelectAll}
                            aria-label="Selecionar todos"
                          />
                        </TableHead>
                        <TableHead>Código</TableHead>
                        <TableHead>Produto</TableHead>
                        <TableHead>Variação</TableHead>
                        <TableHead className="w-32">Total de Etiquetas</TableHead>
                        <TableHead className="w-28 text-right">Qtd. Pedido</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {order.produtos.map((product) => {
                        const selection = selectedProducts.get(product.id);
                        const isSelected = !!selection;

                        return (
                          <TableRow key={product.id}>
                            <TableCell>
                              <Checkbox
                                checked={isSelected}
                                onCheckedChange={(checked) =>
                                  handleProductSelect(product, checked as boolean)
                                }
                                aria-label={`Selecionar ${product.nomeProduto}`}
                              />
                            </TableCell>
                            <TableCell className="font-mono text-sm">
                              {product.codigoProduto}
                            </TableCell>
                            <TableCell>{product.nomeProduto}</TableCell>
                            <TableCell>{product.nomeVariacao}</TableCell>
                            <TableCell>
                              <Input
                                type="number"
                                min={1}
                                value={selection?.labelCount ?? product.quantidade}
                                onChange={(e) =>
                                  handleLabelCountChange(product.id, parseInt(e.target.value) || 1)
                                }
                                disabled={!isSelected}
                                className="w-24 h-8"
                              />
                            </TableCell>
                            <TableCell className="text-right font-medium">
                              {product.quantidade}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={handleClose}>
                Cancelar
              </Button>
              <Button onClick={handlePrint} disabled={!hasSelection} className="gap-2">
                <Printer className="h-4 w-4" />
                Imprimir
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {allPrintingDone ? (
                  <Check className="h-5 w-5 text-green-600" />
                ) : (
                  <Loader2 className="h-5 w-5 animate-spin" />
                )}
                {allPrintingDone ? "Impressão Concluída" : "Imprimindo Etiquetas..."}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <div className="text-sm text-muted-foreground">
                Tipo: <span className="font-medium text-foreground">{getLabelTypeName()}</span>
              </div>

              <div className="space-y-3">
                {printProgress.map((item) => {
                  const isComplete = item.printed >= item.total;
                  const percentage = Math.round((item.printed / item.total) * 100);

                  return (
                    <div
                      key={item.product.id}
                      className="border rounded-lg p-4 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {isComplete ? (
                            <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
                              <Check className="h-4 w-4 text-green-600" />
                            </div>
                          ) : (
                            <Loader2 className="h-6 w-6 animate-spin text-primary" />
                          )}
                          <div>
                            <span className="font-mono text-sm text-muted-foreground">
                              {item.product.codigoProduto}
                            </span>
                            <span className="mx-2">-</span>
                            <span className="font-medium">{item.product.nomeProduto}</span>
                            <span className="text-muted-foreground ml-1">
                              ({item.product.nomeVariacao})
                            </span>
                          </div>
                        </div>
                        <div className="text-sm font-medium">
                          {item.printed} de {item.total}
                          {isComplete && (
                            <span className="text-green-600 ml-2">Concluído</span>
                          )}
                        </div>
                      </div>
                      <Progress value={percentage} className="h-2" />
                    </div>
                  );
                })}
              </div>
            </div>

            {allPrintingDone && (
              <DialogFooter>
                <Button onClick={handleClose}>Fechar</Button>
              </DialogFooter>
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
