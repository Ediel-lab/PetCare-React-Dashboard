import type { Cliente } from './Cliente'

export abstract class Animal {
  #nome: string
  #idade: number
  #peso: number
  #tutor: Cliente

  constructor(
    nome: string,
    idade: number,
    peso: number,
    tutor: Cliente
  ) {
    this.#nome = nome
    this.#idade = idade
    this.#peso = peso
    this.#tutor = tutor
  }

  get nome(): string {
    return this.#nome
  }

  get idade(): number {
    return this.#idade
  }

  get peso(): number {
    return this.#peso
  }

  get tutor(): Cliente {
    return this.#tutor
  }

  public setPeso(peso: number): void {
    if (peso <= 0) throw new Error('Peso inválido')
    this.#peso = peso
  }

  public setIdade(idade: number): void {
    if (idade < 0) throw new Error('Idade inválida')
    this.#idade = idade
  }
}
