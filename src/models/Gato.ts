import { Animal } from './Animal'
import type { Cliente } from './Cliente'

export class Gato extends Animal {
  #raca: string
  #pelagem: string

  constructor(
    nome: string,
    idade: number,
    peso: number,
    tutor: Cliente,
    raca: string,
    pelagem: string
  ) {
    super(nome, idade, peso, tutor)
    this.#raca = raca
    this.#pelagem = pelagem
  }

  get raca(): string {
    return this.#raca
  }

  get pelagem(): string {
    return this.#pelagem
  }

  public recomendarTosa(): string {
    return 'Tosa recomendada a cada 3 meses'
  }
}
