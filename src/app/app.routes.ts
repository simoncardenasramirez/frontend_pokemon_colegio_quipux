import { Routes } from '@angular/router';
import { MenuComponent } from './components/menu-component';
import { PokemonDetailComponent } from './components/pokemon-detail-component';


export const routes: Routes = [
  { path: '', component: MenuComponent },              
  { path: 'pokemon/:name', component: PokemonDetailComponent }, 
  { path: '**', component: MenuComponent },
];