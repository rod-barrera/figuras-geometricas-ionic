import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { TrianguloEscaleno } from '../../domain/triangulo-escaleno';

@Component({
  selector: 'app-triangulo',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
})
export class TrianguloComponent {
  ladoA = 0;
  ladoB = 0;
  ladoC = 0;
  perimetro?: number;

  calcular() {
    if (this.ladoA > 0 && this.ladoB > 0 && this.ladoC > 0) {
      const t = new TrianguloEscaleno(this.ladoA, this.ladoB, this.ladoC);
      this.perimetro = t.calcularPerimetro();
    } else {
      this.perimetro = undefined;
    }
  }
}