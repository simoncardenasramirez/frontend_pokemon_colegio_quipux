import { Component } from '@angular/core';
import { PokemonService } from '../services/pokemon-service';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-menu-component',
    standalone: true,                                 
  imports: [CommonModule, FormsModule, TitleCasePipe, RouterLink], 
  templateUrl: './menu-component.html',
  styleUrl: './menu-component.scss'
})
export class MenuComponent {
  
  query = '';
  page = 0;
  pageSize = 20;
  loading = false;
  error: string | null = null;
  data: { name: string; url: string }[] = [];

  constructor(private api: PokemonService,private router: Router) {
    this.loadPage(this.page);
  }

  loadPage(p: number) {
    this.loading = true;
    this.error = null;
    this.api.listPokemons(p, this.pageSize).subscribe({
      next: (res) => {
        this.data = res.results;
        this.loading = false;
      },
      error: () => {
        this.error = 'Error cargando pokemones.';
        this.loading = false;
      },
    });
  }

  nextPage() { this.page++; this.loadPage(this.page); }
  prevPage() { if (this.page > 0) { this.page--; this.loadPage(this.page); } }

  search() {
    const q = this.query.trim().toLowerCase();
    if (q) this.router.navigate(['/pokemon', q]);   
  }

  spriteFromUrl(url: string) {
    const m = url.match(/\/pokemon\/(\d+)\/?$/);
    return m
      ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${+m[1]}.png`
      : '';
  }

}
