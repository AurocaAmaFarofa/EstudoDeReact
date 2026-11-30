export async function buscarTarefas() {
  const resposta = await fetch('/tarefas/lista-tarefas')

  if (!resposta.ok) {
    throw new Error('Não foi possivel pegar as tarefas')
  }

  return await resposta.json()
}

export async function deletarTarefas(id) {
  const resposta = await fetch(`/tarefas/${id}`, { method: 'DELETE' })

  if (!resposta.ok) {
    throw new Error('Não foi possivel excluir a tarefa')
  }
}

export async function adicionarTarefaService({ nome, tempo, descricao }) {
  const tarefa = {
    nome: nome,
    tempo: tempo,
    descricao: descricao,
  }

  const resposta = await fetch(`/tarefas/adicionar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(tarefa),
  })

  if (!resposta.ok) {
    throw new Error('Não foi possivel criar a tarefa.')
  }

  return await resposta.json()
}
