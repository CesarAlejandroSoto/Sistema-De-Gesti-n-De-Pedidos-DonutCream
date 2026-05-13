import { useState } from "react";
import { ShoppingCart, Plus, Trash2, CheckCircle, AlertTriangle, Wifi, MessageCircle, Bike } from "lucide-react";
import type { Order, OrderChannel, InventoryItem } from "../App";

const DONUT_TYPES = ["Clásica", "Chocolate", "Fresa", "Vainilla", "Arcoíris"];
const ICE_CREAM_FLAVORS = ["Vainilla", "Fresa", "Chocolate", "Mango", "Arequipe", "Mora"];
const TOPPINGS = [
  "Chispas de Chocolate",
  "Oreo Triturado",
  "Gomitas",
  "Maní",
  "Coco Rallado",
  "Frutos Rojos",
  "Nutella",
  "Caramelo",
  "Sprinkles",
];
const CHANNELS: { value: OrderChannel; label: string; icon: React.ReactNode }[] = [
  { value: "Presencial", label: "Presencial", icon: <Wifi size={14} /> },
  { value: "WhatsApp", label: "WhatsApp", icon: <MessageCircle size={14} /> },
  { value: "Domicilio", label: "Domicilio", icon: <Bike size={14} /> },
];

const PRICES: Record<string, number> = {
  Clásica: 14000,
  Chocolate: 15000,
  Fresa: 15000,
  Vainilla: 14000,
  Arcoíris: 16000,
};
const TOPPING_PRICE = 2000;

let orderCounter = 4;

const getDonutImage = (donut: string): string => {
  const donutMap: Record<string, string> = {
    "Clásica": "/images/donas/dona_clasica.jfif",
    "Chocolate": "/images/donas/dona_chocolate.jfif",
    "Fresa": "/images/donas/dona_fresa.jfif",
    "Vainilla": "/images/donas/dona_vainilla.jfif",
    "Arcoíris": "/images/donas/dona_arcoiris.jfif",
  };
  return donutMap[donut] || "";
};

const getIceCreamImage = (flavor: string): string => {
  const flavorMap: Record<string, string> = {
    "Vainilla": "/images/helados/helado_vainilla.jfif",
    "Fresa": "/images/helados/helado_fresa.jfif",
    "Chocolate": "/images/helados/helado_chocolate.jfif",
    "Mango": "/images/helados/helado_mango.jfif",
    "Arequipe": "/images/helados/helado_arequipe.jfif",
    "Mora": "/images/helados/helado_mora.jfif",
  };
  return flavorMap[flavor] || "";
};

interface Props {
  onAddOrder: (order: Order) => void;
  inventory: InventoryItem[];
}

export function NewOrder({ onAddOrder, inventory }: Props) {
  const [clientName, setClientName] = useState("");
  const [donutType, setDonutType] = useState("");
  const [iceCreamFlavor, setIceCreamFlavor] = useState("");
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const [channel, setChannel] = useState<OrderChannel>("Presencial");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);

  const toggleTopping = (topping: string) => {
    setSelectedToppings((prev) =>
      prev.includes(topping) ? prev.filter((t) => t !== topping) : [...prev, topping]
    );
  };

  const total =
    (donutType ? PRICES[donutType] || 14000 : 0) +
    selectedToppings.length * TOPPING_PRICE;

  const isDonutAvailable = (donut: string) => {
    const item = inventory.find((i) => i.name === `Masa ${donut}`);
    return item ? item.stock > 0 : true;
  };

  const isFlavorAvailable = (flavor: string) => {
    const item = inventory.find((i) => i.name === `Helado ${flavor}`);
    return item ? item.stock > 0 : true;
  };

  const isToppingLow = (topping: string) => {
    const item = inventory.find((i) => i.name === topping);
    return item ? item.stock <= item.minStock : false;
  };

  const canSubmit = clientName.trim() && donutType && iceCreamFlavor;

  const handleSubmit = () => {
    if (!canSubmit) return;
    const id = `ORD-${String(orderCounter++).padStart(3, "0")}`;
    const order: Order = {
      id,
      clientName: clientName.trim(),
      donutType,
      iceCreamFlavor,
      toppings: selectedToppings,
      channel,
      status: "Recibido",
      createdAt: new Date(),
      updatedAt: new Date(),
      notes: notes.trim(),
      total,
    };
    onAddOrder(order);
    setLastOrder(order);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setClientName("");
      setDonutType("");
      setIceCreamFlavor("");
      setSelectedToppings([]);
      setNotes("");
      setChannel("Presencial");
      setLastOrder(null);
    }, 4000);
  };

  if (submitted && lastOrder) {
    return (
      <div className="flex flex-col items-center justify-center min-h-64 gap-4">
        <div
          className="rounded-2xl p-8 text-center shadow-lg max-w-md w-full"
          style={{ backgroundColor: "#F0FDF4", border: "2px solid #22C55E" }}
        >
          <CheckCircle size={48} className="mx-auto mb-3" style={{ color: "#16A34A" }} />
          <h2 style={{ color: "#15803D" }}>¡Pedido enviado a cocina!</h2>
          <p className="mt-1" style={{ color: "#166534", fontSize: "0.875rem" }}>
            {lastOrder.id} — {lastOrder.clientName}
          </p>
          <div
            className="mt-4 rounded-xl p-4 text-left"
            style={{ backgroundColor: "white" }}
          >
            <div className="flex justify-between mb-1">
              <span style={{ fontSize: "0.875rem", color: "#4B5563" }}>Dona:</span>
              <span style={{ fontSize: "0.875rem" }}>{lastOrder.donutType}</span>
            </div>
            <div className="flex justify-between mb-1">
              <span style={{ fontSize: "0.875rem", color: "#4B5563" }}>Helado:</span>
              <span style={{ fontSize: "0.875rem" }}>{lastOrder.iceCreamFlavor}</span>
            </div>
            {lastOrder.toppings.length > 0 && (
              <div className="flex justify-between mb-1">
                <span style={{ fontSize: "0.875rem", color: "#4B5563" }}>Toppings:</span>
                <span style={{ fontSize: "0.875rem" }}>{lastOrder.toppings.join(", ")}</span>
              </div>
            )}
            <div
              className="flex justify-between mt-2 pt-2"
              style={{ borderTop: "1px solid #E5E7EB" }}
            >
              <span style={{ color: "#E8631A" }}>Total:</span>
              <span style={{ color: "#E8631A" }}>
                ${lastOrder.total.toLocaleString("es-CO")}
              </span>
            </div>
          </div>
          <p className="mt-3" style={{ fontSize: "0.75rem", color: "#6B7280" }}>
            El pedido ya está visible en la pantalla de cocina
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Form */}
      <div className="lg:col-span-2 space-y-5">
        {/* Client & Channel */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="mb-4" style={{ color: "#1F2937" }}>
            Información del Cliente
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block mb-1" style={{ fontSize: "0.875rem", color: "#374151" }}>
                Nombre del cliente *
              </label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Ej: María García"
                className="w-full px-3 py-2 rounded-lg border outline-none transition-colors"
                style={{
                  borderColor: "#D1D5DB",
                  fontSize: "0.875rem",
                }}
              />
            </div>
            <div>
              <label className="block mb-2" style={{ fontSize: "0.875rem", color: "#374151" }}>
                Canal de pedido *
              </label>
              <div className="flex gap-2">
                {CHANNELS.map((ch) => (
                  <button
                    key={ch.value}
                    onClick={() => setChannel(ch.value)}
                    className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg border transition-all"
                    style={{
                      borderColor: channel === ch.value ? "#E8631A" : "#E5E7EB",
                      backgroundColor: channel === ch.value ? "#FFF3EC" : "white",
                      color: channel === ch.value ? "#E8631A" : "#6B7280",
                      fontSize: "0.8125rem",
                    }}
                  >
                    {ch.icon}
                    {ch.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Donut Type */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="mb-4" style={{ color: "#1F2937" }}>
            Tipo de Dona *
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {DONUT_TYPES.map((d) => {
              const available = isDonutAvailable(d);
              return (
                <button
                  key={d}
                  onClick={() => available && setDonutType(d)}
                  disabled={!available}
                  className="flex flex-col items-center p-3 rounded-xl border-2 transition-all relative overflow-hidden"
                  style={{
                    borderColor: donutType === d ? "#E8631A" : "#F3F4F6",
                    backgroundColor: donutType === d ? "#FFF3EC" : available ? "white" : "#F9FAFB",
                    opacity: available ? 1 : 0.5,
                    cursor: available ? "pointer" : "not-allowed",
                  }}
                >
                  <img
                    src={getDonutImage(d)}
                    alt={d}
                    style={{
                      width: "80px",
                      height: "80px",
                      objectFit: "cover",
                      borderRadius: "0.5rem",
                    }}
                  />
                  <span
                    className="mt-2"
                    style={{
                      fontSize: "0.8125rem",
                      color: donutType === d ? "#E8631A" : "#374151",
                      fontWeight: "500",
                    }}
                  >
                    {d}
                  </span>
                  <span style={{ fontSize: "0.7rem", color: "#9CA3AF" }}>
                    ${(PRICES[d] || 14000).toLocaleString("es-CO")}
                  </span>
                  {!available && (
                    <span
                      className="absolute top-1 right-1 px-1 rounded"
                      style={{ fontSize: "0.5rem", backgroundColor: "#FEE2E2", color: "#DC2626" }}
                    >
                      Agotado
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Ice Cream */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="mb-4" style={{ color: "#1F2937" }}>
            Sabor de Helado *
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {ICE_CREAM_FLAVORS.map((f) => {
              const available = isFlavorAvailable(f);
              return (
                <button
                  key={f}
                  onClick={() => available && setIceCreamFlavor(f)}
                  disabled={!available}
                  className="flex flex-col items-center p-3 rounded-xl border-2 transition-all relative overflow-hidden"
                  style={{
                    borderColor: iceCreamFlavor === f ? "#E8631A" : "#F3F4F6",
                    backgroundColor: iceCreamFlavor === f ? "#FFF3EC" : available ? "white" : "#F9FAFB",
                    opacity: available ? 1 : 0.5,
                    cursor: available ? "pointer" : "not-allowed",
                  }}
                >
                  <img
                    src={getIceCreamImage(f)}
                    alt={f}
                    style={{
                      width: "80px",
                      height: "80px",
                      objectFit: "cover",
                      borderRadius: "0.5rem",
                    }}
                  />
                  <span
                    className="mt-2"
                    style={{
                      fontSize: "0.8125rem",
                      color: iceCreamFlavor === f ? "#E8631A" : "#374151",
                      fontWeight: "500",
                    }}
                  >
                    {f}
                  </span>
                  {!available && (
                    <span
                      className="absolute top-1 right-1 px-1 rounded"
                      style={{ fontSize: "0.5rem", backgroundColor: "#FEE2E2", color: "#DC2626" }}
                    >
                      Agotado
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Toppings */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="mb-4" style={{ color: "#1F2937" }}>
            Toppings{" "}
            <span style={{ fontSize: "0.875rem", color: "#9CA3AF", fontWeight: "normal" }}>
              (opcional — +${TOPPING_PRICE.toLocaleString("es-CO")} c/u)
            </span>
          </h2>
          <div className="flex flex-wrap gap-2">
            {TOPPINGS.map((t) => {
              const low = isToppingLow(t);
              const selected = selectedToppings.includes(t);
              return (
                <button
                  key={t}
                  onClick={() => toggleTopping(t)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-full border transition-all"
                  style={{
                    borderColor: selected ? "#E8631A" : low ? "#FCA5A5" : "#E5E7EB",
                    backgroundColor: selected ? "#E8631A" : low ? "#FEF2F2" : "white",
                    color: selected ? "white" : low ? "#DC2626" : "#374151",
                    fontSize: "0.8125rem",
                  }}
                >
                  {low && !selected && <AlertTriangle size={11} />}
                  {t}
                  {selected && <span style={{ fontSize: "0.65rem" }}>✓</span>}
                </button>
              );
            })}
          </div>
          {selectedToppings.length > 0 && (
            <div className="mt-3 flex items-center gap-2">
              <span style={{ fontSize: "0.8125rem", color: "#6B7280" }}>
                Seleccionados: {selectedToppings.join(", ")}
              </span>
              <button
                onClick={() => setSelectedToppings([])}
                style={{ color: "#EF4444", fontSize: "0.8125rem" }}
              >
                <Trash2 size={13} />
              </button>
            </div>
          )}
        </div>

        {/* Notes */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="mb-3" style={{ color: "#1F2937" }}>
            Notas especiales{" "}
            <span style={{ fontSize: "0.875rem", color: "#9CA3AF", fontWeight: "normal" }}>
              (opcional)
            </span>
          </h2>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Ej: Sin azúcar extra, dirección de domicilio, alergias..."
            rows={3}
            className="w-full px-3 py-2 rounded-lg border outline-none resize-none"
            style={{ borderColor: "#D1D5DB", fontSize: "0.875rem" }}
          />
        </div>
      </div>

      {/* Summary Sidebar */}
      <div className="lg:col-span-1">
        <div
          className="rounded-2xl p-5 shadow-sm sticky top-20"
          style={{ backgroundColor: "white" }}
        >
          <h2 className="mb-4" style={{ color: "#1F2937" }}>
            Resumen del Pedido
          </h2>

          <div className="space-y-3 mb-5">
            <SummaryRow label="Cliente" value={clientName || "—"} />
            <SummaryRow label="Canal" value={channel} />
            <SummaryRow label="Dona" value={donutType || "—"} />
            <SummaryRow label="Helado" value={iceCreamFlavor || "—"} />
            <SummaryRow
              label="Toppings"
              value={selectedToppings.length > 0 ? selectedToppings.join(", ") : "Ninguno"}
            />
            {notes && <SummaryRow label="Notas" value={notes} />}
          </div>

          <div
            className="py-3 mb-5"
            style={{ borderTop: "2px solid #F3F4F6", borderBottom: "2px solid #F3F4F6" }}
          >
            <div className="flex justify-between items-center">
              <span style={{ color: "#6B7280" }}>Subtotal dona</span>
              <span>${donutType ? (PRICES[donutType] || 14000).toLocaleString("es-CO") : "0"}</span>
            </div>
            {selectedToppings.length > 0 && (
              <div className="flex justify-between items-center mt-1">
                <span style={{ color: "#6B7280" }}>
                  Toppings ({selectedToppings.length})
                </span>
                <span>
                  ${(selectedToppings.length * TOPPING_PRICE).toLocaleString("es-CO")}
                </span>
              </div>
            )}
            <div className="flex justify-between items-center mt-2">
              <span style={{ color: "#E8631A" }}>Total</span>
              <span style={{ color: "#E8631A", fontSize: "1.125rem" }}>
                ${total.toLocaleString("es-CO")}
              </span>
            </div>
          </div>

          {!canSubmit && (
            <p
              className="text-center mb-3"
              style={{ fontSize: "0.75rem", color: "#9CA3AF" }}
            >
              Completa cliente, dona y helado para enviar
            </p>
          )}

          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl transition-all"
            style={{
              backgroundColor: canSubmit ? "#E8631A" : "#E5E7EB",
              color: canSubmit ? "white" : "#9CA3AF",
              cursor: canSubmit ? "pointer" : "not-allowed",
            }}
          >
            <Plus size={18} />
            Enviar a Cocina
          </button>
        </div>
      </div>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-2">
      <span style={{ fontSize: "0.8125rem", color: "#9CA3AF", flexShrink: 0 }}>{label}</span>
      <span
        style={{ fontSize: "0.8125rem", color: "#1F2937", textAlign: "right" }}
        className="truncate max-w-32"
        title={value}
      >
        {value}
      </span>
    </div>
  );
}
