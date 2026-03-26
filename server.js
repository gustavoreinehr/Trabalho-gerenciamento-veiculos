const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let veiculos = [
  { id: 1, marca: 'Toyota', modelo: 'Corolla', ano: 2022, cor: 'Prata', preco: 120000 },
  { id: 2, marca: 'Honda', modelo: 'Civic', ano: 2023, cor: 'Preto', preco: 135000 },
  { id: 3, marca: 'Volkswagen', modelo: 'Golf', ano: 2021, cor: 'Branco', preco: 110000 }
];

app.get('/veiculos', (req, res) => {
  res.json(veiculos);
});

app.get('/veiculos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const veiculo = veiculos.find(v => v.id === id);

  if (!veiculo) {
    return res.status(404).json({ erro: 'Veiculo não encontrado' });
  }

  res.json(veiculo);
});

app.post('/veiculos', (req, res) => {
  const { marca, modelo, ano, cor, preco } = req.body;

  if (!marca || !modelo || !ano || !cor || !preco) {
    return res.status(400).json({ erro: 'Todos os atributos são obrigatórios (marca, modelo, ano, cor, preco)' });
  }

  if (typeof marca !== 'string' || typeof modelo !== 'string' || typeof cor !== 'string') {
    return res.status(400).json({ erro: 'Os campos marca, modelo e cor devem ser strings' });
  }

  if (typeof ano !== 'number' || typeof preco !== 'number') {
    return res.status(400).json({ erro: 'Os campos ano e preco devem ser números' });
  }

  const novoVeiculo = {
    id: veiculos.length > 0 ? Math.max(...veiculos.map(v => v.id)) + 1 : 1,
    marca,
    modelo,
    ano,
    cor,
    preco
  };

  veiculos.push(novoVeiculo);
  res.status(201).json(novoVeiculo);
});

app.patch('/veiculos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = veiculos.findIndex(v => v.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: 'Veiculo não encontrado' });
  }

  const allowedFields = ['marca', 'modelo', 'ano', 'cor', 'preco'];
  const updates = {};
  const body = req.body;

  for (const field of allowedFields) {
    if (body[field] !== undefined) {
      const value = body[field];

      if (['marca', 'modelo', 'cor'].includes(field) && typeof value !== 'string') {
        return res.status(400).json({ erro: `O campo ${field} deve ser uma string.` });
      }
      if (['ano', 'preco'].includes(field) && typeof value !== 'number') {
        return res.status(400).json({ erro: `O campo ${field} deve ser um número.` });
      }

      updates[field] = value;
    }
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ erro: 'Nenhum campo válido para atualização foi fornecido.' });
  }

  veiculos[index] = { ...veiculos[index], ...updates };
  res.json(veiculos[index]);
});

app.delete('/veiculos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = veiculos.findIndex(v => v.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: 'Veiculo não encontrado' });
  }

  const veiculoRemovido = veiculos.splice(index, 1);
  res.json({ mensagem: 'Veiculo excluído com sucesso', veiculo: veiculoRemovido[0] });
});

app.listen(port, () => {
  console.log(`Acesso em: http://localhost:${port}/veiculos`);
});
