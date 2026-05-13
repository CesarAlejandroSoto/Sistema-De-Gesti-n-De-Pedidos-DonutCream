import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { TrendingUp, ShoppingCart, DollarSign, Clock } from "lucide-react";
import type { Order } from "../App";

const ORANGE = "#E8631A";
const COLORS = ["#E8631A", "#F59E0B", "#22C55E", "#3B82F6", "#8B5CF6", "#EC4899"];

interface Props {
  orders: Order[];
}

function formatCOP(value: number) {
  return `$${value.toLocaleString("es-CO")}`;
}

export function Reports({ orders }: Props) {
  // Donut type count
  const donutCounts = orders.reduce(
    (acc, o) => ({ ...acc, [o.donutType]: (acc[o.donutType] || 0) + 1 }),
    {} as Record<string, number>
  );
  const donutData = Object.entries(donutCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  // Ice cream flavor count
  const flavorCounts = orders.reduce(
    (acc, o) => ({ ...acc, [o.iceCreamFlavor]: (acc[o.iceCreamFlavor] || 0) + 1 }),
    {} as Record<string, number>
  );
  const flavorData = Object.entries(flavorCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  // Topping frequency
  const toppingCounts: Record<string, number> = {};
  orders.forEach((o) => o.toppings.forEach((t) => { toppingCounts[t] = (toppingCounts[t] || 0) + 1; }));
  const toppingData = Object.entries(toppingCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  // Channel distribution
  const channelCounts = orders.reduce(
    (acc, o) => ({ ...acc, [o.channel]: (acc[o.channel] || 0) + 1 }),
    {} as Record<string, number>
  );
  const channelData = Object.entries(channelCounts).map(([name, value]) => ({ name, value }));

  // Simulated hourly sales (demo data + real orders spread)
  const hourlyBase: Record<string, number> = {
    "10am": 2, "11am": 4, "12pm": 8, "1pm": 6, "2pm": 5,
    "3pm": 9, "4pm": 12, "5pm": 10, "6pm": 7, "7pm": 4,
  };
  const hourlyData = Object.entries(hourlyBase).map(([hour, count]) => ({ hour, pedidos: count }));

  // KPIs
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((a, o) => a + o.total, 0);
  const avgTicket = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;
  const deliveredOrders = orders.filter((o) => o.status === "Entrega").length;

  // Status breakdown
  const statusCounts = orders.reduce(
    (acc, o) => ({ ...acc, [o.status]: (acc[o.status] || 0) + 1 }),
    {} as Record<string, number>
  );

  return (
    <div className="space-y-6">
      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          icon={<ShoppingCart size={20} style={{ color: ORANGE }} />}
          label="Pedidos hoy"
          value={String(totalOrders)}
          bg="#FFF3EC"
        />
        <KpiCard
          icon={<DollarSign size={20} style={{ color: "#22C55E" }} />}
          label="Ventas del día"
          value={formatCOP(totalRevenue)}
          bg="#F0FDF4"
        />
        <KpiCard
          icon={<TrendingUp size={20} style={{ color: "#3B82F6" }} />}
          label="Ticket promedio"
          value={formatCOP(avgTicket)}
          bg="#EFF6FF"
        />
        <KpiCard
          icon={<Clock size={20} style={{ color: "#8B5CF6" }} />}
          label="Entregados"
          value={`${deliveredOrders} / ${totalOrders}`}
          bg="#F5F3FF"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Pedidos por hora */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="mb-4" style={{ color: "#1F2937" }}>
            Pedidos por hora (hoy)
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={hourlyData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="hour" tick={{ fontSize: 11, fill: "#9CA3AF" }} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} />
              <Tooltip
                contentStyle={{ borderRadius: 8, fontSize: 12 }}
                formatter={(v) => [`${v} pedidos`, "Pedidos"]}
              />
              <Bar dataKey="pedidos" fill={ORANGE} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Canal de pedidos */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="mb-4" style={{ color: "#1F2937" }}>
            Canal de pedidos
          </h3>
          {channelData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={channelData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                  labelLine={false}
                  fontSize={11}
                >
                  {channelData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <EmptyChart />
          )}
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Donas más pedidas */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="mb-4" style={{ color: "#1F2937" }}>
            🍩 Donas más pedidas
          </h3>
          {donutData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart
                data={donutData}
                layout="vertical"
                margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: "#9CA3AF" }} />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fontSize: 11, fill: "#6B7280" }}
                  width={70}
                />
                <Tooltip
                  contentStyle={{ borderRadius: 8, fontSize: 12 }}
                  formatter={(v) => [`${v} pedidos`, "Pedidos"]}
                />
                <Bar dataKey="count" fill="#F59E0B" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <EmptyChart />
          )}
        </div>

        {/* Sabores más pedidos */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="mb-4" style={{ color: "#1F2937" }}>
            🍦 Sabores de helado más pedidos
          </h3>
          {flavorData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart
                data={flavorData}
                layout="vertical"
                margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: "#9CA3AF" }} />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fontSize: 11, fill: "#6B7280" }}
                  width={70}
                />
                <Tooltip
                  contentStyle={{ borderRadius: 8, fontSize: 12 }}
                  formatter={(v) => [`${v} pedidos`, "Pedidos"]}
                />
                <Bar dataKey="count" fill="#3B82F6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <EmptyChart />
          )}
        </div>
      </div>

      {/* Toppings ranking */}
      {toppingData.length > 0 && (
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="mb-4" style={{ color: "#1F2937" }}>
            ✨ Toppings más populares
          </h3>
          <div className="space-y-3">
            {toppingData.map((t, i) => {
              const maxCount = toppingData[0].count;
              return (
                <div key={t.name} className="flex items-center gap-3">
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center text-white flex-shrink-0"
                    style={{ backgroundColor: COLORS[i % COLORS.length], fontSize: "0.7rem" }}
                  >
                    {i + 1}
                  </span>
                  <span
                    className="w-36 flex-shrink-0"
                    style={{ fontSize: "0.8125rem", color: "#374151" }}
                  >
                    {t.name}
                  </span>
                  <div
                    className="flex-1 rounded-full h-3 overflow-hidden"
                    style={{ backgroundColor: "#F3F4F6" }}
                  >
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${(t.count / maxCount) * 100}%`,
                        backgroundColor: COLORS[i % COLORS.length],
                      }}
                    />
                  </div>
                  <span style={{ fontSize: "0.8125rem", color: "#6B7280", width: 32, textAlign: "right" }}>
                    {t.count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Status summary table */}
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <h3 className="mb-4" style={{ color: "#1F2937" }}>
          Estado de pedidos
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {(["Recibido", "En preparación", "Visto bueno", "Entrega"] as const).map((s) => {
            const count = statusCounts[s] || 0;
            const colors: Record<string, { bg: string; text: string }> = {
              Recibido: { bg: "#FEF3C7", text: "#D97706" },
              "En preparación": { bg: "#EFF6FF", text: "#2563EB" },
              "Visto bueno": { bg: "#F0FDF4", text: "#16A34A" },
              Entrega: { bg: "#F5F3FF", text: "#7C3AED" },
            };
            return (
              <div
                key={s}
                className="rounded-xl p-4 text-center"
                style={{ backgroundColor: colors[s].bg }}
              >
                <p
                  style={{ fontSize: "1.75rem", color: colors[s].text }}
                >
                  {count}
                </p>
                <p style={{ fontSize: "0.75rem", color: colors[s].text }}>{s}</p>
              </div>
            );
          })}
        </div>
      </div>

      <p style={{ fontSize: "0.75rem", color: "#9CA3AF", textAlign: "center" }}>
        Los datos de pedidos por hora son ilustrativos del prototipo. En producción se generarían con base en la base de datos real.
      </p>
    </div>
  );
}

function KpiCard({
  icon,
  label,
  value,
  bg,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  bg: string;
}) {
  return (
    <div
      className="rounded-2xl p-4 shadow-sm"
      style={{ backgroundColor: bg }}
    >
      <div className="mb-2">{icon}</div>
      <p style={{ fontSize: "0.75rem", color: "#6B7280" }}>{label}</p>
      <p style={{ color: "#1F2937", fontSize: "1rem" }}>{value}</p>
    </div>
  );
}

function EmptyChart() {
  return (
    <div
      className="h-48 flex items-center justify-center rounded-xl"
      style={{ backgroundColor: "#F9FAFB" }}
    >
      <p style={{ color: "#D1D5DB", fontSize: "0.875rem" }}>
        Registra pedidos para ver estadísticas
      </p>
    </div>
  );
}
