import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/ReactToastify.css";
import CampoTexto from "./CampoTexto";
import { olvidarUsuario, recordarUsuario } from "../sesion";

export const EditarPerfil = () => {
  const navigate = useNavigate();
  const [selectedIcon, setSelectedIcon] = useState("/default.avif");
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    username: "",
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [showDeleteForm, setShowDeleteForm] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const icons = [
    { src: "/avatar/hombre.png", nombre: "Hombre" },
    { src: "/avatar/mujer.png", nombre: "Mujer" },
    { src: "/avatar/futbolista.png", nombre: "Futbolista" },
    { src: "/avatar/chicafut.png", nombre: "Chica futbolista" },
    { src: "/avatar/bombero.png", nombre: "Bombero" },
    { src: "/avatar/mono.png", nombre: "Mono" },
  ];

  // Cargar datos del usuario al montar el componente
  useEffect(() => {
    const loadUserData = async () => {
      try {
        const response = await fetch("/api/perfil");
        if (response.status === 401) {
          olvidarUsuario();
          navigate("/iniciarsesion", { replace: true });
          return;
        }
        const data = await response.json();

        if (data.success && data.user) {
          setUserData({
            name: data.user.nombre || "",
            email: data.user.email || "",
            username: data.user.usuario || "",
          });
          setSelectedIcon(data.user.avatar || "/default.avif");
        }
      } catch (error) {
        toast.error("Error al cargar datos del usuario");
        console.error("Error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadUserData();
  }, [navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      // Validación básica
      if (!userData.name || !userData.email || !userData.username) {
        throw new Error("Todos los campos son obligatorios");
      }

      const response = await fetch("/api/perfil", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: userData.name,
          email: userData.email,
          username: userData.username,
          avatar: selectedIcon,
        }),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || "Error al actualizar el perfil");
      }

      recordarUsuario({
        nombre: userData.name,
        usuario: userData.username,
        avatar: selectedIcon,
      });

      toast.success("Perfil actualizado correctamente");
      setTimeout(() => navigate("/mainhome"), 1500);
    } catch (error) {
      toast.error(error.message);
      console.error("Error:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error("Las contraseñas no coinciden");
      return;
    }

    try {
      const response = await fetch("/api/cambiar-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword,
        }),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || "Error al cambiar la contraseña");
      }

      toast.success("Contraseña cambiada correctamente");
      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      setShowPasswordForm(false);
    } catch (error) {
      toast.error(error.message);
      console.error("Error:", error);
    }
  };

  const handleDeleteSubmit = async (e) => {
    e.preventDefault();
    setIsDeleting(true);

    try {
      const response = await fetch("/api/eliminar-cuenta", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password: deletePassword }),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || "Error al eliminar la cuenta");
      }

      olvidarUsuario();
      toast.success("Tu cuenta se ha eliminado");
      setTimeout(() => navigate("/", { replace: true }), 1500);
    } catch (error) {
      toast.error(error.message);
      console.error("Error:", error);
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return <p className="contenedor py-16 text-tenue">Cargando perfil...</p>;
  }

  return (
    <div className="contenedor max-w-4xl py-10 sm:py-14">
      <ToastContainer position="top-center" autoClose={3000} theme="dark" />
      <h1 className="text-5xl mb-8">Tu perfil</h1>

      <form onSubmit={handleSubmit} className="panel p-5 sm:p-8">
        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-5">
            <CampoTexto
              etiqueta="Nombre"
              name="name"
              autoComplete="name"
              maxLength={50}
              value={userData.name}
              onChange={handleInputChange}
              required
            />
            <CampoTexto
              etiqueta="Correo electrónico"
              type="email"
              name="email"
              autoComplete="email"
              maxLength={100}
              value={userData.email}
              onChange={handleInputChange}
              required
            />
            <CampoTexto
              etiqueta="Nombre de usuario"
              name="username"
              autoComplete="username"
              maxLength={50}
              value={userData.username}
              onChange={handleInputChange}
              required
            />
          </div>

          <fieldset>
            <legend className="font-medium mb-3">Avatar</legend>
            <div className="flex items-center gap-6">
              <img
                src={selectedIcon}
                alt="Avatar elegido"
                className="w-24 h-24 sm:w-28 sm:h-28 flex-none rounded-full object-cover bg-realce"
              />
              <div className="grid grid-cols-3 gap-3">
                {icons.map((icon) => (
                  <button
                    key={icon.src}
                    type="button"
                    aria-label={icon.nombre}
                    aria-pressed={selectedIcon === icon.src}
                    onClick={() => setSelectedIcon(icon.src)}
                    className={`rounded-full ring-2 ring-offset-2 ring-offset-panel transition ${
                      selectedIcon === icon.src
                        ? "ring-verde"
                        : "ring-transparent hover:ring-borde"
                    }`}
                  >
                    <img
                      src={icon.src}
                      alt=""
                      className="w-14 h-14 rounded-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </fieldset>
        </div>
        <button type="submit" disabled={isSaving} className="boton mt-8 w-full sm:w-auto">
          {isSaving ? "Guardando..." : "Guardar cambios"}
        </button>
      </form>

      <section className="panel p-5 sm:p-8 mt-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl">Contraseña</h2>
          <button
            type="button"
            aria-expanded={showPasswordForm}
            onClick={() => setShowPasswordForm(!showPasswordForm)}
            className="boton-secundario"
          >
            {showPasswordForm ? "Cancelar" : "Cambiar contraseña"}
          </button>
        </div>

        {showPasswordForm && (
          <form onSubmit={handlePasswordSubmit} className="space-y-5 mt-6 max-w-md">
            <CampoTexto
              etiqueta="Contraseña actual"
              type="password"
              name="currentPassword"
              autoComplete="current-password"
              value={passwordData.currentPassword}
              onChange={handlePasswordChange}
              required
            />
            <CampoTexto
              etiqueta="Nueva contraseña"
              ayuda="Al menos 8 caracteres"
              type="password"
              name="newPassword"
              autoComplete="new-password"
              minLength={8}
              value={passwordData.newPassword}
              onChange={handlePasswordChange}
              required
            />
            <CampoTexto
              etiqueta="Repite la nueva contraseña"
              type="password"
              name="confirmPassword"
              autoComplete="new-password"
              value={passwordData.confirmPassword}
              onChange={handlePasswordChange}
              required
            />
            <button type="submit" className="boton">
              Guardar contraseña
            </button>
          </form>
        )}
      </section>

      <section className="panel p-5 sm:p-8 mt-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl">Eliminar cuenta</h2>
          <button
            type="button"
            aria-expanded={showDeleteForm}
            disabled={isDeleting}
            onClick={() => {
              setShowDeleteForm(!showDeleteForm);
              setDeletePassword("");
            }}
            className="boton-secundario"
          >
            {showDeleteForm ? "Cancelar" : "Eliminar mi cuenta"}
          </button>
        </div>

        {showDeleteForm && (
          <form onSubmit={handleDeleteSubmit} className="space-y-5 mt-6 max-w-md">
            <p>
              Se borrarán tu nombre, tu correo, tu usuario y tu avatar. No se
              puede deshacer.
            </p>
            <CampoTexto
              etiqueta="Escribe tu contraseña para confirmar"
              type="password"
              name="deletePassword"
              autoComplete="current-password"
              value={deletePassword}
              onChange={(e) => setDeletePassword(e.target.value)}
              required
            />
            <button type="submit" disabled={isDeleting} className="boton-peligro">
              {isDeleting ? "Eliminando..." : "Eliminar definitivamente"}
            </button>
          </form>
        )}
      </section>
    </div>
  );
};

export default EditarPerfil;
