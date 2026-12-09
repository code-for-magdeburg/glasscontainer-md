import { Routes } from '@angular/router';
import { Impress } from './pages/impress/impress';
import { List } from './pages/list/list';
import { MapPage } from './pages/map/map';
import { Privacy } from './pages/privacy/privacy';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'map' },
  { path: 'map', component: MapPage, title: 'Karte – Glascontainer Magdeburg' },
  { path: 'list', component: List, title: 'Liste – Glascontainer Magdeburg' },
  { path: 'privacy', component: Privacy, title: 'Datenschutz – Glascontainer Magdeburg' },
  { path: 'impress', component: Impress, title: 'Impressum – Glascontainer Magdeburg' },
  { path: '**', redirectTo: 'map' },
];
