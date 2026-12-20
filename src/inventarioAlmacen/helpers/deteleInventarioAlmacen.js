import axios from 'axios'


export const deleteInventarioAlmacen =async (id) => {
    await axios.delete(`/inventarioAlmacen/${id}`)
};