import axios from 'axios'


export const deleteEmpleadoSucursal =async (id) => {
    await axios.delete(`/empleadoSucursal/${id}`)
};