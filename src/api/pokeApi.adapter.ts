//Una clase adaptadora sirve como puente entre el paquete de terceros y nuestro codigo

import axios from "axios";

export class PokeApiAdapter{

    private readonly axios = axios


    async getRequest<T>(url: string): Promise<T>{
        const { data } = await axios.get<T>(url)
        return data
    }

    async post(url: string, data: any){}

    async patch(url: string, data: any){}

    async delete(url: string){}
}