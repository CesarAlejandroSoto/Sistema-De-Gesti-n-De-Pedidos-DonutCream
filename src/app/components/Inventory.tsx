import { useState } from "react";
import { AlertTriangle, CheckCircle, Package, Plus, Minus } from "lucide-react";
import type { InventoryItem } from "../App";

type Category = "Todos" | InventoryItem["category"];
const CATEGORIES: Category[] = ["Todos", "Donas", "Helados", "Toppings", "Insumos"];

const CATEGORY_ICONS: Record<string, string> = {
  Donas: "🍩",
  Helados: "🍦",
  Toppings: "✨",
  Insumos: "📦",
};

interface Props {
  inventory: InventoryItem[];
  onUpdateStock: (itemId: string, newStock: number) => void;
}

export function Inventory({ inventory, onUpdateStock }: Props) {
  const [category, setCategory] = useState<Category>("Todos");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");

  const lowItems = inventory.filter((i) => i.stock <= i.minStock);
  const filtered =
    category === "Todos" ? inventory : inventory.filter((i) => i.category === category);

  const startEdit = (item: InventoryItem) => {
    setEditingId(item.id);
    setEditValue(String(item.stock));
  };

  const confirmEdit = (item: InventoryItem) => {
    const val = parseFloat(editValue);
    if (!isNaN(val) && val >= 0) {
      onUpdateStock(item.id, Math.round(val * 10) / 10);
    }
    setEditingId(null);
  };

  const adjust = (item: InventoryItem, delta: number) => {
    const newVal = Math.max(0, Math.round((item.stock + delta) * 10) / 10);
    onUpdateStock(item.id, newVal);
  };

  const stockPercent = (item: InventoryItem) => {
    const safeMax = item.minStock * 4;
    return Math.min(100, (item.stock / safeMax) * 100);
  };

  const stockColor = (item: InventoryItem) => {
    if (item.stock === 0) return "#EF4444";
    if (item.stock <= item.minStock) return "#F59E0B";
    return "#22C55E";
  };

  return (
    <div className="space-y-5">
      {/* Alert Banner */}
      {lowItems.length > 0 && (
        <div
          className="rounded-2xl p-4 border-2"
          style={{ backgroundColor: "#FEF3C7", borderColor: "#FCD34D" }}
        >
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle size={18} style={{ color: "#D97706" }} />
            <h3 style={{ color: "#92400E" }}>
              {lowItems.length} insumo{lowItems.length > 1 ? "s" : ""} con stock bajo
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {lowItems.map((item) => (
              <span
                key={item.id}
                className="flex items-center gap-1 px-2 py-1 rounded-lg"
                style={{
                  backgroundColor: item.stock === 0 ? "#FEE2E2" : "#FFFBEB",
                  color: item.stock === 0 ? "#DC2626" : "#D97706",
                  fontSize: "0.75rem",
                  border: `1px solid ${item.stock === 0 ? "#FCA5A5" : "#FCD34D"}`,
                }}
              >
                {item.stock === 0 ? "⚠️" : "🔸"} {item.name}: {item.stock} {item.unit}{" "}
                (mín: {item.minStock})
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {CATEGORIES.filter((c) => c !== "Todos").map((cat) => {
          const items = inventory.filter((i) => i.category === cat);
          const low = items.filter((i) => i.stock <= i.minStock).length;
          return (
            <div
              key={cat}
              className="rounded-xl p-4 bg-white shadow-sm border"
              style={{ borderColor: low > 0 ? "#FCD34D" : "#F3F4F6" }}
            >
              <div className="flex items-center justify-between mb-1">
                <span style={{ fontSize: "1.25rem" }}>{CATEGORY_ICONS[cat]}</span>
                {low > 0 ? (
                  <span
                    className="text-xs px-1.5 py-0.5 rounded-full"
                    style={{ backgroundColor: "#FEE2E2", color: "#DC2626" }}
                  >
                    {low} bajo
                  </span>
                ) : (
                  <CheckCircle size={14} style={{ color: "#22C55E" }} />
                )}
              </div>
              <p style={{ fontSize: "0.875rem", color: "#1F2937" }}>{cat}</p>
              <p style={{ fontSize: "0.75rem", color: "#9CA3AF" }}>{items.length} items</p>
            </div>
          );
        })}
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className="px-4 py-1.5 rounded-full border transition-all"
            style={{
              borderColor: category === cat ? "#E8631A" : "#E5E7EB",
              backgroundColor: category === cat ? "#E8631A" : "white",
              color: category === cat ? "white" : "#6B7280",
              fontSize: "0.8125rem",
            }}
          >
            {cat !== "Todos" && CATEGORY_ICONS[cat]} {cat}
          </button>
        ))}
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="px-5 py-4" style={{ borderBottom: "1px solid #F3F4F6" }}>
          <div className="flex items-center gap-2">
            <Package size={16} style={{ color: "#E8631A" }} />
            <h2 style={{ color: "#1F2937" }}>
              {category === "Todos" ? "Todos los insumos" : category} ({filtered.length})
            </h2>
          </div>
        </div>

        <div className="divide-y divide-gray-50">
          {filtered.map((item) => {
            const pct = stockPercent(item);
            const color = stockColor(item);
            const isLow = item.stock <= item.minStock;
            const isEditing = editingId === item.id;

            return (
              <div
                key={item.id}
                className="px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-3"
                style={{ backgroundColor: isLow && item.stock === 0 ? "#FFF5F5" : isLow ? "#FFFBEB" : "white" }}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span style={{ fontSize: "0.875rem" }}>
                      {CATEGORY_ICONS[item.category]}
                    </span>
                    <span style={{ fontSize: "0.875rem", color: "#1F2937" }}>{item.name}</span>
                    {isLow && (
                      <span
                        className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full"
                        style={{
                          backgroundColor: item.stock === 0 ? "#FEE2E2" : "#FEF3C7",
                          color: item.stock === 0 ? "#DC2626" : "#D97706",
                          fontSize: "0.65rem",
                        }}
                      >
                        <AlertTriangle size={9} />
                        {item.stock === 0 ? "Agotado" : "Stock bajo"}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <div
                      className="flex-1 rounded-full h-2 overflow-hidden"
                      style={{ backgroundColor: "#F3F4F6" }}
                    >
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, backgroundColor: color }}
                      />
                    </div>
                    <span style={{ fontSize: "0.7rem", color: "#9CA3AF", whiteSpace: "nowrap" }}>
                      Mín: {item.minStock} {item.unit}
                    </span>
                  </div>
                </div>

                {/* Stock control */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => adjust(item, -1)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg border transition-colors"
                    style={{ borderColor: "#E5E7EB", color: "#6B7280" }}
                  >
                    <Minus size={13} />
                  </button>

                  {isEditing ? (
                    <input
                      type="number"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onBlur={() => confirmEdit(item)}
                      onKeyDown={(e) => e.key === "Enter" && confirmEdit(item)}
                      className="w-20 text-center rounded-lg border px-2 py-1 outline-none"
                      style={{ fontSize: "0.875rem", borderColor: "#E8631A" }}
                      autoFocus
                    />
                  ) : (
                    <button
                      onClick={() => startEdit(item)}
                      className="w-20 text-center rounded-lg border px-2 py-1 transition-colors"
                      style={{
                        fontSize: "0.875rem",
                        borderColor: isLow ? (item.stock === 0 ? "#FCA5A5" : "#FCD34D") : "#E5E7EB",
                        color: color,
                        backgroundColor: isLow ? (item.stock === 0 ? "#FFF5F5" : "#FFFBEB") : "#F9FAFB",
                      }}
                    >
                      {item.stock} {item.unit}
                    </button>
                  )}

                  <button
                    onClick={() => adjust(item, 1)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg border transition-colors"
                    style={{ borderColor: "#E5E7EB", color: "#6B7280" }}
                  >
                    <Plus size={13} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <p style={{ fontSize: "0.75rem", color: "#9CA3AF", textAlign: "center" }}>
        Haz clic en el valor para editar directamente. Los insumos se descuentan automáticamente al registrar un pedido.
      </p>
    </div>
  );
}
