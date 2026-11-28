import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-product-card',
  standalone: true,
  templateUrl: './product_card.html',
  styleUrl: './product_card.scss'
})
export class ProductCardComponent {
  product = input.required<any>();
  productAdded = output<any>();

  ajouterAuPanier() {
    this.productAdded.emit(this.product());
  }
}