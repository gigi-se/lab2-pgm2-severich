import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-editor-filtro',
  imports: [],
  standalone: true,
  templateUrl: './editor-filtro.html',
  styleUrl: './editor-filtro.css',
})
export class EditorFiltro {
  brillo = signal(100);
  contraste = signal(100);
  blur = signal(0);
  vintage = signal(false);

  filtroScss = computed(() => {
    if (this.vintage()) {
      return 'filter: sepia(0.6) saturate(0.7) contrast(1.2) brightness(0.95)';
    }
    return `filter: brightness(${this.brillo()}%) contrast(${this.contraste()}%) blur(${this.blur()}px);`;
  });

  actualizar(prop: string, evento: Event) {
    const valor = (evento.target as HTMLInputElement).value;
    if (prop === 'brillo') this.brillo.set(+valor);
    if (prop === 'contraste') this.contraste.set(+valor);
    if (prop === 'blur') this.blur.set(+valor);
  }

  aplicarVintage() {
    this.vintage.set(true);
    console.log("ingreso")
  }

  quitarVintage() {
    this.vintage.set(false);
  }
}