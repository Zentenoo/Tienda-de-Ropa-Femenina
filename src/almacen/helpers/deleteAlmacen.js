import axios from 'axios'


export const deteteAlmacen =async (id) => {
    await axios.delete(`/almacen/${id}`)
};