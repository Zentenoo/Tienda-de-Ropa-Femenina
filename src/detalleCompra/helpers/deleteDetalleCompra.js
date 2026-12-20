import axios from 'axios'


export const deleteDetalleCompra =async (id) => {
    await axios.delete(`/detalleCompra/${id}`)
};