import { useState } from 'react'
import { useEffect } from 'react'
import { buscarTarefas, deletarTarefas } from '../services/tarefaService.js'

export default function Tarefa() {
  const [tarefas, setTarefas] = useState([])

  async function excluirTarefa(id) {
    await deletarTarefas(id)
    setTarefas((atuais) => atuais.filter((tarefa) => tarefa.id !== id))
  }

  useEffect(() => {
    async function carregar() {
      const dados = await buscarTarefas()
      setTarefas(dados)
    }

    carregar()
  }, [])

  function verificarTarefas() {
    return tarefas.length > 0
  }

  return (
    <ul className="mx-auto w-full max-w-md space-y-3">
      {verificarTarefas() ? (
        tarefas.map((tarefa) => (
          <li
            key={tarefa.id}
            className="flex items-center justify-between gap-4 rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-200 transition hover:shadow-md"
          >
            <div className="min-w-0">
              <p className="truncate font-medium text-gray-800">
                {tarefa.nome}
              </p>
              <span className="mt-1 inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                ⏱ {tarefa.tempo} {Number(tarefa.tempo) === 1 ? 'hora' : 'horas'}
              </span>
              <p className="mt-1 text-gray-400 transition hover:text-blue-700">
                {tarefa.descricao?.trim() ? tarefa.descricao : 'Sem descrição'}
              </p>
            </div>

            <button
              onClick={() => excluirTarefa(tarefa.id)}
              className="shrink-0 cursor-pointer rounded-lg bg-green-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-green-700 active:scale-95"
            >
              Exlcuir
            </button>
          </li>
        ))
      ) : (
        <li className="text-center text-grey-500">Ainda não há tarefas.</li>
      )}
    </ul>
  )
}
