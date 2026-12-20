import axios from 'axios'


export const deleteVenta =async (id) => {
    await axios.delete(`/venta/${id}`)
};