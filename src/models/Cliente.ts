export class Cliente {
  #nome: string
  #idade: number
  #endereco: string
  #CPF: string

  constructor(nome: string, idade: number, endereco: string, CPF: string) {
    this.#nome = nome
    this.#idade = idade
    this.#endereco = endereco
    this.#CPF = CPF
  }

  get nome(): string {
    return this.#nome
  }

  get idade(): number {
    return this.#idade
  }

  get endereco(): string {
    return this.#endereco
  }

  get CPF(): string {
    return this.#CPF
  }

  public setEndereco(novoEndereco: string): void {
    if (!novoEndereco || novoEndereco.length < 5) {
      throw new Error('Endereço inválido')
    }
    this.#endereco = novoEndereco
  }
}
