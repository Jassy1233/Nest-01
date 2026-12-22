import axios from 'axios'
import type { Move, PokeapiResponse } from '../interfaces/pokeapi-response.interface';

export class Pokemon {
    public readonly id: number
    public name: string

    constructor(id: number, name: string){
        this.id = id;
        this.name = name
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
        const { data } = await axios.get<PokeapiResponse>('https://pokeapi.co/api/v2/pokemon/4')

        return data.moves
    }
}

export const charmander = new Pokemon(4, "Charmander");

console.log(charmander.getMoves())

//let numeroMovimientos = await charmander.getMoves()

//console.log(numeroMovimientos + 10)