import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulaire',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulaire.html',
  styleUrl: './formulaire.scss'
})
export class FormulaireComponent {
  nom: string = '';
  email = signal('');

  envoyer() {
    console.log('Nom :', this.nom);
    console.log('Email :', this.email());
  }
}