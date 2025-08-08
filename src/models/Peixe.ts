import { Animal } from './Animal'
import type { Cliente } from './Cliente'

export class Peixe extends Animal {
  #tipoAgua: string
  #tamanhoAquario: number

  constructor(
    nome: string,
    idade: number,
    peso: number,
    tutor: Cliente,
    tipoAgua: string,
    tamanhoAquario: number
  ) {
    super(nome, idade, peso, tutor)
    this.#tipoAgua = tipoAgua
    this.#tamanhoAquario = tamanhoAquario
  }

  get tipoAgua(): string {
    return this.#tipoAgua
  }

  get tamanhoAquario(): number {
    return this.#tamanhoAquario
  }

  public setTamanhoAquario(tamanho: number): void {
    if (tamanho <= 0) throw new Error('Tamanho inválido')
    this.#tamanhoAquario = tamanho
  }

  public recomendarLimpezaAquario(): string {
    return 'Limpeza recomendada a cada semana'
  }
}
