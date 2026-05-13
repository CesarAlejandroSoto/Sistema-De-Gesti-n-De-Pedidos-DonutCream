import { useState } from "react";
import { Clock, ChefHat, CheckCircle, Truck, Wifi, MessageCircle, Bike } from "lucide-react";
import type { Order, OrderStatus } from "../App";

const STATUS_FLOW: OrderStatus[] = ["Recibido", "En preparación", "Visto bueno", "Entrega"];

const STATUS_CONFIG: Record<
  OrderStatus,
  { bg: string; border: string; badge: string; badgeText: string; next: string }
> = {
  Recibido: {
    bg: "#FEF3C7",
    border: "#FCD34D",
    badge: "#F59E0B",
    badgeText: "white",
    next: "Iniciar preparación",
  },
  "En preparación": {
    bg: "#EFF6FF",
    border: "#93C5FD",
    badge: "#3B82F6",
    badgeText: "white",
    next: "Marcar listo",
  },
  "Visto bueno": {
    bg: "#F0FDF4",
    border: "#86EFAC",
    badge: "#22C55E",
    badgeText: "white",
    next: "Entregar",
  },
  Entrega: {
    bg: "#F5F3FF",
    border: "#C4B5FD",
    badge: "#8B5CF6",
    badgeText: "white",
    next: "",
  },
};

const STATUS_ICONS: Record<OrderStatus, React.ReactNode> = {
  Recibido: <Clock size={14} />,
  "En preparación": <ChefHat size={14} />,
  "Visto bueno": <CheckCircle size={14} />,
  Entrega: <Truck size={14} />,
};

const CHANNEL_ICONS: Record<string, React.ReactNode> = {
  Presencial: <Wifi size={11} />,
  WhatsApp: <MessageCircle size={11} />,
  Domicilio: <Bike size={11} />,
};

function elapsed(date: Date) {
  const secs = Math.floor((Date.now() - date.getTime()) / 1000);
  if (secs < 60) return `${secs}s`;
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins}m`;
  return `${Math.floor(mins / 60)}h ${mins % 60}m`;
}

interface Props {
  orders: Order[];
  onUpdateStatus: (orderId: string, status: OrderStatus) => void;
}

export function Kitchen({ orders, onUpdateStatus }: Props) {
  const [filter, setFilter] = useState<OrderStatus | "Todos">("Todos");
  const [now, setNow] = useState(Date.now());

  // Refresh elapsed times every 30s
  useState(() => {
    const interval = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(interval);
  });

  const active = orders.filter((o) => o.status !== "Entrega");
  const delivered = orders.filter((o) => o.status === "Entrega");
  const filtered =
    filter === "Todos" ? orders : orders.filter((o) => o.status === filter);

  const counts = STATUS_FLOW.reduce(
    (acc, s) => ({ ...acc, [s]: orders.filter((o) => o.status === s).length }),
    {} as Record<OrderStatus, number>
  );

  const advanceStatus = (order: Order) => {
    const idx = STATUS_FLOW.indexOf(order.status);
    if (idx < STATUS_FLOW.length - 1) {
      onUpdateStatus(order.id, STATUS_FLOW[idx + 1]);
    }
  };

  return (
    <div className="space-y-5">
      {/* Status Summary Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {STATUS_FLOW.map((s) => {
          const cfg = STATUS_CONFIG[s];
          return (
            <div
              key={s}
              className="rounded-xl p-4 flex flex-col gap-1 border-2"
              style={{ backgroundColor: cfg.bg, borderColor: cfg.border }}
            >
              <div className="flex items-center justify-between">
                <span style={{ color: cfg.badge }}>{STATUS_ICONS[s]}</span>
                <span
                  className="rounded-full w-7 h-7 flex items-center justify-center"
                  style={{ backgroundColor: cfg.badge, color: cfg.badgeText, fontSize: "0.875rem" }}
                >
                  {counts[s] || 0}
                </span>
              </div>
              <span style={{ fontSize: "0.8125rem", color: "#374151" }}>{s}</span>
            </div>
          );
        })}
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 flex-wrap">
        {(["Todos", ...STATUS_FLOW] as (OrderStatus | "Todos")[]).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className="px-4 py-1.5 rounded-full border transition-all"
            style={{
              borderColor: filter === s ? "#E8631A" : "#E5E7EB",
              backgroundColor: filter === s ? "#E8631A" : "white",
              color: filter === s ? "white" : "#6B7280",
              fontSize: "0.8125rem",
            }}
          >
            {s}
            {s !== "Todos" && (
              <span className="ml-1" style={{ opacity: 0.8 }}>
                ({counts[s as OrderStatus] || 0})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Orders Grid */}
      {filtered.length === 0 ? (
        <div
          className="rounded-2xl p-12 text-center"
          style={{ backgroundColor: "white" }}
        >
          <ChefHat size={40} className="mx-auto mb-3" style={{ color: "#D1D5DB" }} />
          <p style={{ color: "#9CA3AF" }}>No hay pedidos en esta categoría</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered
            .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
            .map((order) => {
              const cfg = STATUS_CONFIG[order.status];
              const isCompleted = order.status === "Entrega";
              return (
                <div
                  key={order.id}
                  className="rounded-2xl border-2 overflow-hidden shadow-sm transition-all"
                  style={{
                    borderColor: cfg.border,
                    backgroundColor: isCompleted ? "#FAFAFA" : "white",
                    opacity: isCompleted ? 0.75 : 1,
                  }}
                >
                  {/* Card Header */}
                  <div
                    className="px-4 py-3 flex items-center justify-between"
                    style={{ backgroundColor: cfg.bg }}
                  >
                    <div>
                      <span
                        style={{
                          fontSize: "0.75rem",
                          color: "#6B7280",
                          fontFamily: "monospace",
                        }}
                      >
                        {order.id}
                      </span>
                      <h3 style={{ color: "#1F2937", lineHeight: "1.2" }}>
                        {order.clientName}
                      </h3>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span
                        className="flex items-center gap-1 px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: cfg.badge,
                          color: cfg.badgeText,
                          fontSize: "0.7rem",
                        }}
                      >
                        {STATUS_ICONS[order.status]}
                        {order.status}
                      </span>
                      <span
                        className="flex items-center gap-1 px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: "#F3F4F6",
                          color: "#6B7280",
                          fontSize: "0.65rem",
                        }}
                      >
                        {CHANNEL_ICONS[order.channel]}
                        {order.channel}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="px-4 py-3 space-y-2">
                    <OrderDetail icon="🍩" label="Dona" value={order.donutType} />
                    <OrderDetail icon="🍦" label="Helado" value={order.iceCreamFlavor} />
                    {order.toppings.length > 0 && (
                      <OrderDetail
                        icon="✨"
                        label="Toppings"
                        value={order.toppings.join(", ")}
                      />
                    )}
                    {order.notes && (
                      <div
                        className="mt-2 px-3 py-2 rounded-lg"
                        style={{ backgroundColor: "#FFFBEB", border: "1px solid #FCD34D" }}
                      >
                        <p style={{ fontSize: "0.75rem", color: "#92400E" }}>
                          📝 {order.notes}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div
                    className="px-4 py-3 flex items-center justify-between"
                    style={{ borderTop: "1px solid #F3F4F6" }}
                  >
                    <div className="flex items-center gap-1" style={{ color: "#9CA3AF" }}>
                      <Clock size={11} />
                      <span style={{ fontSize: "0.7rem" }}>
                        Hace {elapsed(order.createdAt)}
                      </span>
                    </div>
                    {!isCompleted && (
                      <button
                        onClick={() => advanceStatus(order)}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg transition-all"
                        style={{
                          backgroundColor: cfg.badge,
                          color: "white",
                          fontSize: "0.75rem",
                        }}
                      >
                        {cfg.next}
                      </button>
                    )}
                    {isCompleted && (
                      <span
                        className="flex items-center gap-1"
                        style={{ color: "#8B5CF6", fontSize: "0.75rem" }}
                      >
                        <CheckCircle size={13} /> Entregado
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
        </div>
      )}

      {/* Stats footer */}
      <div
        className="rounded-xl p-4 flex flex-wrap gap-4 justify-between items-center"
        style={{ backgroundColor: "white" }}
      >
        <div>
          <span style={{ fontSize: "0.8125rem", color: "#9CA3AF" }}>Total pedidos hoy</span>
          <p style={{ color: "#1F2937" }}>{orders.length}</p>
        </div>
        <div>
          <span style={{ fontSize: "0.8125rem", color: "#9CA3AF" }}>Activos</span>
          <p style={{ color: "#E8631A" }}>{active.length}</p>
        </div>
        <div>
          <span style={{ fontSize: "0.8125rem", color: "#9CA3AF" }}>Entregados</span>
          <p style={{ color: "#22C55E" }}>{delivered.length}</p>
        </div>
        <div>
          <span style={{ fontSize: "0.8125rem", color: "#9CA3AF" }}>Ventas del día</span>
          <p style={{ color: "#E8631A" }}>
            ${orders.reduce((a, o) => a + o.total, 0).toLocaleString("es-CO")}
          </p>
        </div>
      </div>
    </div>
  );
}

function OrderDetail({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string;
}) {
  return (
    <div className="flex gap-2">
      <span style={{ fontSize: "0.875rem" }}>{icon}</span>
      <div>
        <span style={{ fontSize: "0.7rem", color: "#9CA3AF" }}>{label}</span>
        <p style={{ fontSize: "0.8125rem", color: "#1F2937" }}>{value}</p>
      </div>
    </div>
  );
}
