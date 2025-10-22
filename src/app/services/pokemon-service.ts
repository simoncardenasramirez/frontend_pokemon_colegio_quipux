import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  
  private http = inject(HttpClient);
  private baseUrl = 'https://pokeapi.co/api/v2';

  listPokemons(page = 0, pageSize = 20): Observable<any> {
    const offset = page * pageSize;
    return this.http.get<any>(`${this.baseUrl}/pokemon?offset=${offset}&limit=${pageSize}`);
  }

  getPokemon(nameOrId: string | number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/pokemon/${nameOrId}`);
  }

  extractIdFromUrl(url: string): number | null {
    const m = url.match(/\/pokemon\/(\d+)\/?$/);
    return m ? +m[1] : null;
  }

  getOfficialArtwork(pokemon: any): string | null {
    const art = pokemon?.sprites?.other?.['official-artwork']?.front_default;
    return art ?? pokemon?.sprites?.front_default ?? null;
  }
  
}
