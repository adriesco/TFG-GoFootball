import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import CampoTexto from "./CampoTexto";
import MarcoAcceso from "./MarcoAcceso";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { recordarUsuario } from "../sesion";

function IniciarSesion() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || data.error || "Credenciales incorrectas"
        );
      }

      recordarUsuario(data.user);

      toast.success("Inicio de sesión exitoso");

      setTimeout(() => {
        navigate("/mainhome");
      }, 2000);
    } catch (error) {
      console.error("Error en el inicio de sesión:", error);
      setError(error.message || "Ocurrió un error al iniciar sesión");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <MarcoAcceso titulo="Iniciar sesión">
      <form onSubmit={handleSubmit} className="space-y-5">
        <CampoTexto
          etiqueta="Email"
          type="email"
          name="email"
          autoComplete="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="tu@email.com"
          required
        />
        <CampoTexto
          etiqueta="Contraseña"
          type="password"
          name="password"
          autoComplete="current-password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        {error && (
          <p role="alert" className="p-3 rounded-lg bg-red-950 text-red-200">
            {error}
          </p>
        )}

        <button type="submit" disabled={isLoading} className="boton w-full">
          {isLoading ? "Iniciando sesión..." : "Iniciar sesión"}
        </button>
      </form>
      <p className="mt-6 text-tenue">
        ¿No tienes cuenta?{" "}
        <Link to="/registro" className="font-semibold text-verde hover:underline">
          Regístrate
        </Link>
      </p>
      <ToastContainer position="top-center" autoClose={3000} theme="dark" />
    </MarcoAcceso>
  );
}

export default IniciarSesion;
