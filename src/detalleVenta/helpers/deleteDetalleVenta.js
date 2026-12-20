import axios from 'axios'


export const deleteDetalleVenta =async (id) => {
    await axios.delete(`/detalleVenta/${id}`)
};