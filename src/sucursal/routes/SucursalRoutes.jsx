import { Route, Routes } from "react-router-dom"
import { SucursalPage, CreateSucursal } from "../pages"
import { EditarSucursal } from "../pages/EditarSucursal"

export const SucursalRoutes = () => {
  return (
    <Routes>
      <Route path="/*" element={<SucursalPage />}></Route>
      <Route path="/create" element={<CreateSucursal />}></Route>
      <Route path="/:id" element={<EditarSucursal />}></Route>
    </Routes>
  )
}
