import axios from 'axios'
import type { Move, PokeapiResponse } from '../interfaces/pokeapi-response.interface';
import { PokeApiAdapter } from '../api/pokeApi.adapter';

export class Pokemon {
    public readonly id: number
    public name: string
    private readonly http: PokeApiAdapter;

    constructor(id: number, name: string, http: PokeApiAdapter){
        this.id = id;
        this.name = name;
        //Inyectar dependencias
        this.http = http
    }

    //Get
    get imageUrl(): string{
        return `https://pokemon.com/${this.id}.jpg`
    }

    //Métodos
    scream(){
        console.log(`${this.name.toUpperCase()}!!!`)
    }

    speak(){
        console.log(`${this.name}, ${this.name}`)
    }

    //Métodos asincronos

    async getMoves(): Promise<Move[]>{
        //const { data } = await this.http.getRequest('https://pokeapi.co/api/v2/pokemon/4')
        const data = await this.http.getRequest<PokeapiResponse>('https://pokeapi.co/api/v2/pokemon/4')
        return data.moves
    }
}

const pokeApi = new PokeApiAdapter();

export const charmander = new Pokemon(4, "Charmander", pokeApi);

console.log(charmander.getMoves())

//let numeroMovimientos = await charmander.getMoves()

//console.log(numeroMovimientos + 10)