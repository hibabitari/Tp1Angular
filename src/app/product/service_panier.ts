import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PanierService {
  // Signal pour stocker les produits du panier
  panier = signal<any[]>([]);

  ajouterAuPanier(produit: any) {
    const panierActuel = this.panier();
    this.panier.set([...panierActuel, produit]);
    console.log('Produit ajouté au panier !', produit);
  }

  getNombreArticles() {
    return this.panier().length;
  }
}