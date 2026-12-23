import { useId } from "react";

export default function CampoTexto({ etiqueta, ayuda, ...props }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block font-medium mb-1.5">
        {etiqueta}
      </label>
      <input
        id={id}
        className="campo"
        aria-describedby={ayuda ? `${id}-ayuda` : undefined}
        {...props}
      />
      {ayuda && (
        <p id={`${id}-ayuda`} className="text-sm text-tenue mt-1.5">
          {ayuda}
        </p>
      )}
    </div>
  );
}
