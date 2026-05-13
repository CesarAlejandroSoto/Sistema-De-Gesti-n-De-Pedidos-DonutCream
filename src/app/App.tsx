import { useState } from "react";
import { NewOrder } from "./components/NewOrder";
import { Kitchen } from "./components/Kitchen";
import { Inventory } from "./components/Inventory";
import { Reports } from "./components/Reports";
import { Login } from "./components/Login";
import { ShoppingCart, ChefHat, Package, BarChart3, LogOut } from "lucide-react";

export type OrderChannel = "Presencial" | "WhatsApp" | "Domicilio";
export type OrderStatus = "Recibido" | "En preparación" | "Visto bueno" | "Entrega";

export interface Order {
  id: string;
  clientName: string;
  donutType: string;
  iceCreamFlavor: string;
  toppings: string[];
  channel: OrderChannel;
  status: OrderStatus;
  createdAt: Date;
  updatedAt: Date;
  notes: string;
  total: number;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: "Donas" | "Helados" | "Toppings" | "Insumos";
  stock: number;
  minStock: number;
  unit: string;
  consumoPerOrder: number;
}

const initialInventory: InventoryItem[] = [
  { id: "d1", name: "Masa Clásica", category: "Donas", stock: 50, minStock: 15, unit: "und", consumoPerOrder: 1 },
  { id: "d2", name: "Masa Chocolate", category: "Donas", stock: 40, minStock: 15, unit: "und", consumoPerOrder: 1 },
  { id: "d3", name: "Masa Fresa", category: "Donas", stock: 30, minStock: 15, unit: "und", consumoPerOrder: 1 },
  { id: "d4", name: "Masa Vainilla", category: "Donas", stock: 35, minStock: 15, unit: "und", consumoPerOrder: 1 },
  { id: "d5", name: "Masa Arcoíris", category: "Donas", stock: 12, minStock: 15, unit: "und", consumoPerOrder: 1 },
  { id: "h1", name: "Helado Vainilla", category: "Helados", stock: 8, minStock: 10, unit: "L", consumoPerOrder: 0.1 },
  { id: "h2", name: "Helado Fresa", category: "Helados", stock: 12, minStock: 10, unit: "L", consumoPerOrder: 0.1 },
  { id: "h3", name: "Helado Chocolate", category: "Helados", stock: 15, minStock: 10, unit: "L", consumoPerOrder: 0.1 },
  { id: "h4", name: "Helado Mango", category: "Helados", stock: 6, minStock: 10, unit: "L", consumoPerOrder: 0.1 },
  { id: "h5", name: "Helado Arequipe", category: "Helados", stock: 11, minStock: 10, unit: "L", consumoPerOrder: 0.1 },
  { id: "h6", name: "Helado Mora", category: "Helados", stock: 9, minStock: 10, unit: "L", consumoPerOrder: 0.1 },
  { id: "t1", name: "Chispas de Chocolate", category: "Toppings", stock: 500, minStock: 100, unit: "g", consumoPerOrder: 20 },
  { id: "t2", name: "Oreo Triturado", category: "Toppings", stock: 300, minStock: 100, unit: "g", consumoPerOrder: 25 },
  { id: "t3", name: "Gomitas", category: "Toppings", stock: 80, minStock: 100, unit: "g", consumoPerOrder: 20 },
  { id: "t4", name: "Maní", category: "Toppings", stock: 400, minStock: 100, unit: "g", consumoPerOrder: 20 },
  { id: "t5", name: "Coco Rallado", category: "Toppings", stock: 250, minStock: 100, unit: "g", consumoPerOrder: 15 },
  { id: "t6", name: "Frutos Rojos", category: "Toppings", stock: 90, minStock: 100, unit: "g", consumoPerOrder: 30 },
  { id: "t7", name: "Nutella", category: "Toppings", stock: 600, minStock: 150, unit: "g", consumoPerOrder: 30 },
  { id: "t8", name: "Caramelo", category: "Toppings", stock: 450, minStock: 150, unit: "g", consumoPerOrder: 25 },
  { id: "t9", name: "Sprinkles", category: "Toppings", stock: 200, minStock: 100, unit: "g", consumoPerOrder: 10 },
];

const seedOrders: Order[] = [
  {
    id: "ORD-001",
    clientName: "Laura M.",
    donutType: "Chocolate",
    iceCreamFlavor: "Fresa",
    toppings: ["Oreo Triturado", "Sprinkles"],
    channel: "WhatsApp",
    status: "En preparación",
    createdAt: new Date(Date.now() - 8 * 60000),
    updatedAt: new Date(Date.now() - 5 * 60000),
    notes: "Sin azúcar extra",
    total: 18000,
  },
  {
    id: "ORD-002",
    clientName: "Camilo R.",
    donutType: "Clásica",
    iceCreamFlavor: "Arequipe",
    toppings: ["Nutella", "Maní"],
    channel: "Presencial",
    status: "Visto bueno",
    createdAt: new Date(Date.now() - 15 * 60000),
    updatedAt: new Date(Date.now() - 2 * 60000),
    notes: "",
    total: 20000,
  },
  {
    id: "ORD-003",
    clientName: "Sofía P.",
    donutType: "Fresa",
    iceCreamFlavor: "Vainilla",
    toppings: ["Frutos Rojos", "Coco Rallado"],
    channel: "Domicilio",
    status: "Recibido",
    createdAt: new Date(Date.now() - 2 * 60000),
    updatedAt: new Date(Date.now() - 2 * 60000),
    notes: "Dirección: Cra 27 #45-12",
    total: 22000,
  },
];

const tabs = [
  { id: "orders", label: "Nueva Orden", icon: ShoppingCart },
  { id: "kitchen", label: "Cocina", icon: ChefHat },
  { id: "inventory", label: "Inventario", icon: Package },
  { id: "reports", label: "Reportes", icon: BarChart3 },
];

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [activeTab, setActiveTab] = useState("orders");
  const [orders, setOrders] = useState<Order[]>(seedOrders);
  const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory);

  const handleLogin = (email: string) => {
    setUserEmail(email);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserEmail("");
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  const addOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
    setInventory((prev) =>
      prev.map((item) => {
        const donutKey = `Masa ${order.donutType}`;
        const heladoKey = `Helado ${order.iceCreamFlavor}`;
        if (item.name === donutKey || item.name === heladoKey) {
          return { ...item, stock: Math.max(0, item.stock - item.consumoPerOrder) };
        }
        if (order.toppings.includes(item.name)) {
          return { ...item, stock: Math.max(0, item.stock - item.consumoPerOrder) };
        }
        return item;
      })
    );
  };

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, status: newStatus, updatedAt: new Date() } : o
      )
    );
  };

  const updateInventoryStock = (itemId: string, newStock: number) => {
    setInventory((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, stock: newStock } : item))
    );
  };

  const lowStockCount = inventory.filter((i) => i.stock <= i.minStock).length;
  const pendingKitchen = orders.filter(
    (o) => o.status === "Recibido" || o.status === "En preparación"
  ).length;

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FFF8F0" }}>
      {/* Header */}
      <header style={{ backgroundColor: "#E8631A" }} className="text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-3xl">🍩</div>
            <div>
              <h1 style={{ color: "white", fontSize: "1.25rem" }} className="leading-tight">
                Donut Cream
              </h1>
              <p style={{ fontSize: "0.75rem", opacity: 0.85 }}>Sistema de Gestión de Pedidos</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {lowStockCount > 0 && (
              <div
                className="flex items-center gap-1 px-2 py-1 rounded-full text-xs"
                style={{ backgroundColor: "#FEE2E2", color: "#991B1B" }}
              >
                <Package size={12} />
                {lowStockCount} alertas
              </div>
            )}
            {pendingKitchen > 0 && (
              <div
                className="flex items-center gap-1 px-2 py-1 rounded-full text-xs"
                style={{ backgroundColor: "#FEF3C7", color: "#92400E" }}
              >
                <ChefHat size={12} />
                {pendingKitchen} en cocina
              </div>
            )}
            <div className="flex items-center gap-3 ml-4 pl-4" style={{ borderLeft: "1px solid rgba(255,255,255,0.3)" }}>
              <span style={{ fontSize: "0.875rem", opacity: 0.9 }}>{userEmail}</span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 px-3 py-1 rounded-lg transition-all hover:opacity-80"
                style={{ backgroundColor: "rgba(255,255,255,0.2)" }}
              >
                <LogOut size={14} />
                <span style={{ fontSize: "0.875rem" }}>Salir</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="flex items-center gap-2 px-5 py-3 border-b-2 transition-colors relative"
                  style={{
                    borderBottomColor: activeTab === tab.id ? "#E8631A" : "transparent",
                    color: activeTab === tab.id ? "#E8631A" : "#6B7280",
                    backgroundColor: "transparent",
                  }}
                >
                  <Icon size={16} />
                  <span style={{ fontSize: "0.875rem" }}>{tab.label}</span>
                  {tab.id === "kitchen" && pendingKitchen > 0 && (
                    <span
                      className="absolute top-1 right-1 w-4 h-4 rounded-full flex items-center justify-center text-white"
                      style={{ backgroundColor: "#EF4444", fontSize: "0.625rem" }}
                    >
                      {pendingKitchen}
                    </span>
                  )}
                  {tab.id === "inventory" && lowStockCount > 0 && (
                    <span
                      className="absolute top-1 right-1 w-4 h-4 rounded-full flex items-center justify-center text-white"
                      style={{ backgroundColor: "#EF4444", fontSize: "0.625rem" }}
                    >
                      {lowStockCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {activeTab === "orders" && (
          <NewOrder onAddOrder={addOrder} inventory={inventory} />
        )}
        {activeTab === "kitchen" && (
          <Kitchen orders={orders} onUpdateStatus={updateOrderStatus} />
        )}
        {activeTab === "inventory" && (
          <Inventory inventory={inventory} onUpdateStock={updateInventoryStock} />
        )}
        {activeTab === "reports" && <Reports orders={orders} />}
      </main>
    </div>
  );
}
