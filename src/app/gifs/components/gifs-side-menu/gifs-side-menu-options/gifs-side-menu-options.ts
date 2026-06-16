import { Component } from '@angular/core';
import { MenuOptions } from '../../../interfaces/menu-options';
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-gifs-side-menu-options',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './gifs-side-menu-options.html',
  styleUrl: './gifs-side-menu-options.css',
})
export class GifsSideMenuOptions {
  menuOptions: MenuOptions[] = [
    {icon: 'pi pi-chart-line', label: 'Trending', subLabel: 'Gifs Populares', route: '/dashboard/trending'},
    {icon: 'pi pi-search', label: 'Buscador', subLabel: 'Buscar Gifs', route: '/dashboard/search'},
  ];
}
