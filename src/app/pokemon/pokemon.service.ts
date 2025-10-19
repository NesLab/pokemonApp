import { Injectable } from '@angular/core';
import { Pokemon } from './pokemon';
import { HttpClient, HttpHeaderResponse, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, of, tap } from 'rxjs';

@Injectable( // il permet a indiquer a angular que lui meme peut avoir dautre independance
 // providedIn: 'root' // le rootil fournit le service a toute lappli; le service est dispo partout 
)
export class PokemonService {

  constructor(private http: HttpClient)
  {

  }

  getPokemonList(): Observable<Pokemon[]>
   {
   // return POKEMONS;
   // on fait une requette http get et on va recevoir un observable
   // on passe une url par parametre
   // tap c'est lequivalent de console log pour observable 
   return this.http.get<Pokemon[]>('api/pokemons').pipe(
    tap((pokemonList) =>  this.log(pokemonList)),
    catchError((error) =>
      this.handleError(error, [])
    )
   )
  }

  getPokemonById(pokemonId: number) : Observable<Pokemon | undefined>
  {
    //return POKEMONS.find(pokemon => pokemon.id == pokemonId);
    return this.http.get<Pokemon>(`api/pokemons/${pokemonId}`).pipe(
      tap((pokemon) => this.log(pokemon)),
      catchError((error) =>
      this.handleError(error, undefined))
    )
  }

  addPokemon(pokemon: Pokemon): Observable<Pokemon>
  {
    const httpOptions = { // Les en-têtes HTTP permettent au client et au serveur de transmettre des informations supplémentaires avec la requête ou la réponse.
      headers: new HttpHeaders({'Content-Type': 'application/json'})
    };
// post<Pokemon> permet de caster le type de retour
    return this.http.post<Pokemon>('api/pokemons', pokemon, httpOptions).pipe(
      tap((reponse) => this.log(reponse)),
      catchError((error) => this.handleError(error, undefined)) )
  }

  updatePokemon(pokemon: Pokemon) : Observable<null>
  { // la particularité du put, c'est qu"on a un header à passer
    const httpOptions = { // Les en-têtes HTTP permettent au client et au serveur de transmettre des informations supplémentaires avec la requête ou la réponse.
      headers: new HttpHeaders({'Content-Type': 'application/json'})
    };

    return this.http.put('api/pokemons', pokemon, httpOptions).pipe(
      tap((reponse) => this.log(reponse)),
      catchError((error) => this.handleError(error, undefined))
    )
  }

  deletePokemon(pokemonId: number) : Observable<null>
  {
    return this.http.delete(`api/pokemons/${pokemonId}`).pipe(
      tap((reponse) => this.log(reponse)),
      catchError((error) => this.handleError(error, undefined))
    );
  }
   // va retourner un flux de donné avec une liste de pokemon 
  searchPokemonList(term: string) : Observable<Pokemon[]>
  {
    return this.http.get<Pokemon[]>(`api/pokemons/?name=${term}`).pipe(
      tap((reponse) => this.log(reponse)),
      catchError((error) => this.handleError(error, []))
    );
  }

  private log(response:any)
  {
    console.table(response);
  }

  private handleError(error: Error, errorValue: any)
  {
    console.error(error);
    return of(errorValue);
  }

  getPokemonTypeList(): string[]
  {
    return ['Plante', 'Feu', 'Insecte', 'Normal', 'Electrik', 'Poison','Fée','Vol','Combat','saispas']
  }
}
