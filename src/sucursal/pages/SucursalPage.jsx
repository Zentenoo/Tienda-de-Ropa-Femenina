import { SucursalList } from "../components/SucursalList"

export const SucursalPage = () => {
  return (
    <>
      <SucursalList></SucursalList>
      <div className="container">
        <a className="btn btn-primary" href="/sucursal/create">Crear Sucursal</a>
      </div>
    </>
  )
}
