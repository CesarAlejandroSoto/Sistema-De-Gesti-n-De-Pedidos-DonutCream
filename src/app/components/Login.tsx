import { useState } from "react";
import { Lock, Mail, Eye, EyeOff } from "lucide-react";

interface LoginProps {
  onLogin: (email: string, password: string) => void;
}

export function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Por favor completa todos los campos");
      return;
    }

    if (!email.includes("@")) {
      setError("Por favor ingresa un email válido");
      return;
    }

    if (password.length < 4) {
      setError("La contraseña debe tener al menos 4 caracteres");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin(email, password);
    }, 1000);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: "#FFF8F0" }}
    >
      <div className="w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <div
            className="text-5xl mb-4"
            style={{ fontSize: "3rem" }}
          >
            🍩
          </div>
          <h1
            className="text-3xl font-bold mb-2"
            style={{ color: "#1F2937" }}
          >
            Donut Cream
          </h1>
          <p style={{ color: "#6B7280" }}>
            Sistema de Gestión de Pedidos
          </p>
        </div>

        {/* Login Card */}
        <div
          className="rounded-3xl p-8 shadow-lg"
          style={{ backgroundColor: "white" }}
        >
          <h2
            className="text-xl font-semibold mb-6 text-center"
            style={{ color: "#1F2937" }}
          >
            Inicia sesión en tu tienda
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label
                className="block mb-2 text-sm font-medium"
                style={{ color: "#374151" }}
              >
                Email
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3 top-3"
                  style={{ color: "#E8631A" }}
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  className="w-full pl-10 pr-4 py-3 rounded-lg border-2 outline-none transition-colors"
                  style={{
                    borderColor: email ? "#E8631A" : "#E5E7EB",
                    fontSize: "0.875rem",
                  }}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                className="block mb-2 text-sm font-medium"
                style={{ color: "#374151" }}
              >
                Contraseña
              </label>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-3 top-3"
                  style={{ color: "#E8631A" }}
                />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3 rounded-lg border-2 outline-none transition-colors"
                  style={{
                    borderColor: password ? "#E8631A" : "#E5E7EB",
                    fontSize: "0.875rem",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div
                className="p-3 rounded-lg text-sm"
                style={{
                  backgroundColor: "#FEE2E2",
                  color: "#DC2626",
                  border: "1px solid #FECACA",
                }}
              >
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-lg font-semibold transition-all mt-6"
              style={{
                backgroundColor: "#E8631A",
                color: "white",
                opacity: isLoading ? 0.7 : 1,
                cursor: isLoading ? "not-allowed" : "pointer",
              }}
            >
              {isLoading ? "Iniciando sesión..." : "Iniciar Sesión"}
            </button>
          </form>

          {/* Demo Info */}
          <div
            className="mt-6 p-4 rounded-lg text-sm"
            style={{
              backgroundColor: "#FFF3EC",
              border: "1px solid #FEED7D",
            }}
          >
            <p style={{ color: "#6B7280", marginBottom: "0.5rem" }}>
              <span style={{ fontWeight: "600" }}>Demo:</span>
            </p>
            <p style={{ color: "#9CA3AF", fontSize: "0.8rem" }}>
              Email: <span style={{ fontFamily: "monospace" }}>demo@donutcream.com</span>
            </p>
            <p style={{ color: "#9CA3AF", fontSize: "0.8rem" }}>
              Contraseña: <span style={{ fontFamily: "monospace" }}>1234</span>
            </p>
          </div>
        </div>

        {/* Footer */}
        <p
          className="text-center mt-6 text-sm"
          style={{ color: "#9CA3AF" }}
        >
          © 2026 Donut Cream. Todos los derechos reservados.
        </p>
      </div>
    </div>
  );
}
