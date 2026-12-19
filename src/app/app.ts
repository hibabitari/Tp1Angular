import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomePage } from './home-page/home-page';
import { AboutPage } from './about-page/about-page';
import { Task } from './task/task';
import { CatalogueComponent } from './product/catalogue';
import { HeaderComponent } from './product/header';
import { SidebarComponent } from './product/sidebar';
import { FooterComponent } from './product/footer'
import { FormulaireComponent } from './formulaire/formulaire';;

@Component({
  imports: [RouterOutlet, HomePage, AboutPage, Task, CatalogueComponent, HeaderComponent, SidebarComponent, FooterComponent, FormulaireComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
