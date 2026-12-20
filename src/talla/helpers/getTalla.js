import axios from 'axios'

export const getTallas = async () => {
    const url = "/talla"
    const resp = await axios.get(url);
    return resp.data.map(talla => ({
        id: talla._id,
        descripcion: talla.descripcion
    }));
}
