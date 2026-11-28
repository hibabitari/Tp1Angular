import { Component } from '@angular/core';
import { PanierService } from './service_panier';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class HeaderComponent {
  constructor(public panier: PanierService) {}
}