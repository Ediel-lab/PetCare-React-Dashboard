import React, { useState } from 'react'
import { Cliente } from '../models/Cliente'
import { Animal } from '../models/Animal'
import { Cachorro } from '../models/Cachorro'
import { Gato } from '../models/Gato'
import { Peixe } from '../models/Peixe'

const Dashboard: React.FC = () => {
  const [cliente] = useState(() => {
    return new Cliente('João', 30, 'Rua das Flores, 123', '123.456.789-00')
  })

  const [animais] = useState<Animal[]>(() => {
    const dog = new Cachorro('Rex', 5, 20, cliente, 'Labrador', 'Grande')
    const cat = new Gato('Mia', 3, 4, cliente, 'Siamês', 'Curta')
    const fish = new Peixe('Nemo', 1, 0.1, cliente, 'Doce', 50)
    return [dog, cat, fish]
  })

  const renderRecomendacao = (animal: Animal): string => {
    if (animal instanceof Cachorro) return animal.recomendarBanho()
    if (animal instanceof Gato) return animal.recomendarTosa()
    if (animal instanceof Peixe) return animal.recomendarLimpezaAquario()
    return ''
  }

  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>PetCare Dashboard</h1>

      <section>
        <h2>Cliente</h2>
        <p>Nome: {cliente.nome}</p>
        <p>Idade: {cliente.idade}</p>
        <p>Endereço: {cliente.endereco}</p>
        <p>CPF: {cliente.CPF}</p>
      </section>

      <section>
        <h2>Animais</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: 20,
          }}
        >
          {animais.map((animal, idx) => (
            <div
              key={idx}
              style={{
                border: '1px solid #ccc',
                borderRadius: 8,
                padding: 10,
              }}
            >
              <h3>{animal.constructor.name}</h3>
              <p>Nome: {animal.nome}</p>
              <p>Idade: {animal.idade} anos</p>
              <p>Peso: {animal.peso} kg</p>

              {animal instanceof Cachorro && <p>Raça: {animal.raca}</p>}
              {animal instanceof Cachorro && <p>Porte: {animal.porte}</p>}

              {animal instanceof Gato && <p>Raça: {animal.raca}</p>}
              {animal instanceof Gato && <p>Pelagem: {animal.pelagem}</p>}

              {animal instanceof Peixe && <p>Tipo de água: {animal.tipoAgua}</p>}
              {animal instanceof Peixe && <p>Tamanho do aquário: {animal.tamanhoAquario} L</p>}

              <p>
                <strong>Recomendação:</strong> {renderRecomendacao(animal)}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Dashboard
