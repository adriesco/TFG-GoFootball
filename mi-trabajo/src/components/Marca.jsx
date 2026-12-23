import { Link } from "react-router-dom";

export default function Marca({ to = "/mainhome" }) {
  return (
    <Link to={to} className="font-titulo font-bold text-2xl tracking-tight text-white">
      Go<span className="text-verde">Football</span>
    </Link>
  );
}
