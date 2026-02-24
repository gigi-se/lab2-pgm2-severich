import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EditorFiltro } from './editor-filtro/editor-filtro';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EditorFiltro],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
