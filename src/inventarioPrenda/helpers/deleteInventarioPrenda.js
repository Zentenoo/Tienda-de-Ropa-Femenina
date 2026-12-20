import axios from 'axios'


export const deleteInventarioPrenda =async (id) => {
    await axios.delete(`/inventarioPrenda/${id}`)
};