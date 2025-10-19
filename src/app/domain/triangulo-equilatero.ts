import { FiguraGeometrica } from './figura-geometrica';

export class TrianguloEquilatero extends FiguraGeometrica {
  constructor(public lado: number) {
    super("Triángulo equilátero");
  }

  calcularPerimetro(): number {
    return this.lado * 3;
  }
}