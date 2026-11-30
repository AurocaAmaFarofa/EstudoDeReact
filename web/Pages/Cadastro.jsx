import { adicionarTarefaService } from '../services/tarefaService'

export default function Cadastro() {
  async function adicionarTarefa(evento) {
    evento.preventDefault()

    const form = evento.target
    const nome = form.nome.value
    const tempo = Number(form.horas.value)
    const descricao = form.descricao.value

    try {
      const dados = await adicionarTarefaService({ nome, tempo, descricao })
      console.log(dados.mensagem)
      alert('Tarefa inserida.')
      form.reset()
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <form
      className="mx-auto mt-8 w-full max-w-md space-y-5 rounded-2xl bg-white p-6 shadow-md"
      onSubmit={adicionarTarefa}
    >
      <h2 className="text-xl font-semibold text-gray-800">Nova tarefa</h2>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="nome" className="text-sm font-medium text-gray-700">
          Nome da tarefa
        </label>
        <input
          name="nome"
          id="nome"
          type="text"
          placeholder="Estudar..."
          required
          className="rounded-lg border border-gray-300 px-3 py-2 text-gray-800 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="nome" className="text-sm font-medium text-gray-700">
          Descrição tarefa
        </label>
        <input
          name="descricao"
          id="descricao"
          type="text"
          placeholder="..."
          required
          className="rounded-lg border border-gray-300 px-3 py-2 text-gray-800 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="horas" className="text-sm font-medium text-gray-700">
          Horas para terminar
        </label>
        <input
          name="horas"
          id="horas"
          type="number"
          min="0.5"
          step="0.5"
          placeholder="Ex: 2"
          required
          className="rounded-lg border border-gray-300 px-3 py-2 text-gray-800 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 py-2.5 font-medium text-white transition hover:bg-blue-700 active:scale-[0.98]"
      >
        Adicionar tarefa
      </button>
    </form>
  )
}
