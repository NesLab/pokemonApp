import { Component, OnInit } from '@angular/core';
import { POKEMONS } from './pokemon/mock-pokemon';
import { Pokemon } from './pokemon/pokemon';

@Component({ 
  selector: 'app-root',  //le nom du composant 
  templateUrl: 'app.component.html'

})
export class AppComponent  {


  constructor() {
    // deconseillé de initialiser ici, 
  }


 /* selectPokemon(event: MouseEvent)
  {
    const index: number = +(event.target as HTMLInputElement).value;
    console.log(`vous avez cliqué sur le pokemon ${this.pokemonList[index].name}`); //back tic
    // ce code permet dintercepter le code du dom mais c'est pas cool de travailler comme ça c'est compliqué
  } */

  /*selectPokemon(pokemonId: string)
  {
    const pokemon: Pokemon|undefined = this.pokemonList.find(pokemon => pokemon.id == +pokemonId)
    if(pokemon)
    {
      console.log(`vous avez demandé le pokemon ${pokemon.name}`); //back tic
      this.pokemonSelected = pokemon;

    }
    else{
      console.log(`vous avez demandé un pokemon qui nexiste pas`); //back tic
      this.pokemonSelected = pokemon;
    }
  } */
}
