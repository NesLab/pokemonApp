import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Pokemon } from '../pokemon';
import { POKEMONS } from '../mock-pokemon';
import { PokemonService } from '../pokemon.service';

@Component({
  selector: 'app-detail-pokemon',
  templateUrl: './detail-pokemon.component.html',
  styleUrl: './detail-pokemon.component.css'
})
export class DetailPokemonComponent implements OnInit {

  pokemonList: Pokemon[];
  pokemon: Pokemon  | undefined;

  constructor(private route : ActivatedRoute,
              private router : Router,
              private pokemonService : PokemonService
                ){
  }
  ngOnInit() {
    //this.pokemonList = this.pokemonService.getPokemonList();  // avant abservable
    this.pokemonService.getPokemonList().subscribe(pokemonList => 
      this.pokemonList = pokemonList)
    const pokemonId: string |null = this.route.snapshot.paramMap.get('id')
    // snapshot pour obtenir la donné a linstant T 
    // paramMap les parametre de lien
    if(pokemonId)
    {
     // this.pokemon = this.pokemonService.getPokemonById(+pokemonId) // le + pour convertir la chaine de caractere en un nombre

     this.pokemonService.getPokemonById(+pokemonId).subscribe(pokemon => this.pokemon = pokemon);
    }
  }

  goToPokemonList() 
  {
    this.router.navigate(['/pokemons']);
  }

  goToEditPokemon(pokemon: Pokemon)
  {
    this.router.navigate(['/edit/pokemon', pokemon.id]);
  }

  deletePokmon(pokemon: Pokemon)
  {
    this.pokemonService.deletePokemon(pokemon.id).
      subscribe(() => this.goToPokemonList()
      );
  }
}
