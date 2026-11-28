import { Component } from '@angular/core';
import { ProductCardComponent } from './product_card';
import { PanierService } from './service_panier';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [ProductCardComponent],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.scss'
})
export class CatalogueComponent {
  produits = [
    { id: 1, name: 'Laptop', description: 'MacBook Pro M3', price: 999, emoji: '💻' },
    { id: 2, name: 'Smartphone', description: 'iPhone 15 Pro', price: 699, emoji: '📱' },
    { id: 3, name: 'Tablette', description: 'iPad Air', price: 499, emoji: '📲' },
    { id: 4, name: 'Casque', description: 'AirPods Max', price: 299, emoji: '🎧' },
    { id: 5, name: 'Montre', description: 'Apple Watch Ultra', price: 399, emoji: '⌚' },
    { id: 6, name: 'Caméra', description: 'GoPro Hero 12', price: 449, emoji: '📷' }
  ];

  constructor(public panier: PanierService) {}

  onProductAdded(produit: any) {
    this.panier.ajouterAuPanier(produit);
  }
}