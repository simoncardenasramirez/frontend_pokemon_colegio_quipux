import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PokemonService } from '../services/pokemon-service';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pokemon-detail-component',
  imports: [CommonModule, FormsModule, TitleCasePipe], 
  templateUrl: './pokemon-detail-component.html',
  styleUrl: './pokemon-detail-component.scss'
})
export class PokemonDetailComponent implements OnInit {
  
  loading = true;
  error: string | null = null;

  pokemon: any = null;
  imageUrl: string | null = null;
  typesStr = '';
  abilitiesStr = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private api: PokemonService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe({
      next: (params) => {
        const name = params.get('name');
        if (!name) {
          this.error = 'Parámetro inválido.';
          this.loading = false;
          return;
        }
        this.fetchPokemon(name);
      }
    });
  }

  private fetchPokemon(nameOrId: string) {
    this.loading = true;
    this.error = null;

    this.api.getPokemon(nameOrId).subscribe({
      next: (p: any) => {
        this.pokemon = p;
        this.imageUrl = this.api.getOfficialArtwork(p);
        this.typesStr = (p.types ?? []).map((t: any) => t.type.name).join(', ');
        this.abilitiesStr = (p.abilities ?? []).map((a: any) => a.ability.name).join(', ');
        this.loading = false;
      },
      error: () => {
        this.error = 'No se encontró el Pokémon.';
        this.loading = false;
      },
    });
  }

  goBack() { this.router.navigateByUrl('/'); }
  kg(wHG: number) { return (wHG / 10).toFixed(1); }
  meters(hDM: number) { return (hDM / 10).toFixed(1); }
}


