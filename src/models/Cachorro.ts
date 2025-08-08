import { Animal } from './Animal'
import type { Cliente } from './Cliente'

export class Cachorro extends Animal {
  #raca: string
  #porte: string

  constructor(
    nome: string,
    idade: number,
    peso: number,
    tutor: Cliente,
    raca: string,
    porte: string
  ) {
    super(nome, idade, peso, tutor)
    this.#raca = raca
    this.#porte = porte
  }

  get raca(): string {
    return this.#raca
  }

  get porte(): string {
    return this.#porte
  }

  public recomendarBanho(): string {
    return 'Banho recomendado a cada 2 semanas'
  }
}
