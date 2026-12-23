import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/ReactToastify.css";
import CampoTexto from "./CampoTexto";
import MarcoAcceso from "./MarcoAcceso";

export default function Registro() {
  const [formData, setFormData] = useState({
    nombre: "",
    usuario: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (!formData.usuario?.trim()) {
      toast.error("Debes elegir un nombre de usuario");
      setIsLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Las contraseñas no coinciden");
      setIsLoading(false);
      return;
    }

    // Validación simple de email (aún se puede hacer más robusta)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("El correo electrónico no es válido");
      setIsLoading(false);
      return;
    }

    // Validación de contraseña mínima (el servidor la vuelve a comprobar)
    if (formData.password.length < 8) {
      toast.error("La contraseña debe tener al menos 8 caracteres");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/registro", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nombre: formData.nombre,
          usuario: formData.usuario,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Error en el registro");
      }

      toast.success("Usuario registrado con éxito");
      setTimeout(() => {
        navigate("/iniciarsesion");
      }, 2000);
    } catch (error) {
      console.error("Error completo:", error);
      toast.error(`${error.message}`);
      setIsLoading(false);
    }
  };

  return (
    <MarcoAcceso titulo="Crear una cuenta">
      <form onSubmit={handleSubmit} className="space-y-5">
        <CampoTexto
          etiqueta="Nombre"
          name="nombre"
          autoComplete="name"
          maxLength={50}
          onChange={handleChange}
          required
        />
        <CampoTexto
          etiqueta="Nombre de usuario"
          name="usuario"
          autoComplete="username"
          maxLength={50}
          onChange={handleChange}
          required
        />
        <CampoTexto
          etiqueta="Email"
          type="email"
          name="email"
          autoComplete="email"
          maxLength={100}
          placeholder="tu@email.com"
          onChange={handleChange}
          required
        />
        <CampoTexto
          etiqueta="Contraseña"
          ayuda="Al menos 8 caracteres"
          type="password"
          name="password"
          autoComplete="new-password"
          onChange={handleChange}
          required
        />
        <CampoTexto
          etiqueta="Repite la contraseña"
          type="password"
          name="confirmPassword"
          autoComplete="new-password"
          onChange={handleChange}
          required
        />
        <button type="submit" disabled={isLoading} className="boton w-full">
          {isLoading ? "Registrando..." : "Crear cuenta"}
        </button>
      </form>
      <p className="mt-6 text-tenue">
        ¿Ya tienes cuenta?{" "}
        <Link to="/iniciarsesion" className="font-semibold text-verde hover:underline">
          Inicia sesión
        </Link>
      </p>
      <ToastContainer position="top-center" theme="dark" />
    </MarcoAcceso>
  );
}
