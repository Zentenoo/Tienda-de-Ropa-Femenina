import axios from 'axios'


export const deleteMercaderia =async (id) => {
    await axios.delete(`/mercaderia/${id}`)
};