import axios from 'axios'

export const getTallas = async () => {
    const url = "http://localhost:5005/talla"
    const resp = await axios.get(url);
    return resp.data.map(talla => ({
        id: talla._id,
        descripcion: talla.descripcion
    }));
}
