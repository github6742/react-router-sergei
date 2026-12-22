import { useContext } from "react";
import useForm from "./hooks/useForms";
import { UsuarioContext } from "./context/UsuarioContentext";
export const LoginScreen = () => {
  const initialForm = {
    nombre: "",
    tecnologia: "",
    email: "",
    redes: "",
  };
  const { formState, nombre, tecnologia, email, redes, onInputChange } =
    useForm(initialForm);

  const { setUsuario } = useContext(UsuarioContext);

  const onSubmit = (e) => {
    e.preventDefault();
    console.log(formState);
    setUsuario(formState);
  };
  return (
    <>
      <form className="container" onSubmit={onSubmit}>
        {/* ----------- */}
        <div className="mb-3">
          <label htmlFor="nombre" className="form-label">
            Nombre
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="Nombre"
            name="nombre"
            valud={nombre}
            onChange={onInputChange}
          />
        </div>
        {/* -------------- */}
        <div className="mb-3">
          <label htmlFor="tecnologia" className="form-label">
            Tecnologia
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="Tecnologia"
            name="tecnologia"
            valud={tecnologia}
            onChange={onInputChange}
          />
        </div>
        {/* -------------- */}
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="Email"
            name="email"
            valud={email}
            onChange={onInputChange}
          />
        </div>
        {/* -------------- */}
        <div className="mb-3">
          <label htmlFor="redes" className="form-label">
            Redes
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="Redes"
            name="redes"
            valud={redes}
            onChange={onInputChange}
          />
        </div>
        {/* -------------- */}
        <button type="submit" className="btn btn-primary">
          Registrar Usuario
        </button>
      </form>
    </>
  );
};
