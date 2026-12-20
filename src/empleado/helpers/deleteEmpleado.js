import axios from 'axios'


export const deleteEmpleado =async (id) => {
    await axios.delete(`/empleado/${id}`)
};