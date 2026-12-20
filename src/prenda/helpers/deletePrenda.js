import axios from 'axios'


export const deletePrenda =async (id) => {
    await axios.delete(`/prenda/${id}`)
};