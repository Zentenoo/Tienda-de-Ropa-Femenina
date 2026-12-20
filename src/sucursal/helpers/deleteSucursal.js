import axios from 'axios'


export const deleteSucursal =async (id) => {
    await axios.delete(`/sucursal/${id}`)
};