import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Circulo } from '../../domain/circulo';

@Component({
  selector: 'app-circulo',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
})
export class CirculoComponent {
  radio = 0;
  perimetro?: number;

  calcular() {
    if (this.radio > 0) {
      const c = new Circulo(this.radio);
      this.perimetro = c.calcularPerimetro();
    } else {
      this.perimetro = undefined;
    }
  }
}