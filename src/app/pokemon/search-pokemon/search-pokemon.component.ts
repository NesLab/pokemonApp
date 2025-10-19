import { Component, OnInit } from '@angular/core';
import { Pokemon } from '../pokemon';
import { Router } from '@angular/router';
import { Observable, Subject } from 'rxjs';

@Component({
  selector: 'app-search-pokemon',
  templateUrl: './search-pokemon.component.html',
})
export class SearchPokemonComponent implements OnInit{
  // un flux de donné dans le temps { ... "a"... "ab"  .. "abc"..}
  searchTerms = new Subject<String>(); // subject nappartien a rxjs, on va stocker 

  // {...PokemonList(a) .. pokemonList(ab) }
  pokemon$: Observable<Pokemon[]>;

  constructor(private router: Router) {

  }

  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

  search(term: string)
  {
    this.searchTerms.next(term);
  }

  goToDetail(pokemon: Pokemon)
  {
    const link = ['/pokemon',pokemon.id];
    this.router.navigate(link)

  }
}
