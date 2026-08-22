import { useEffect, useState } from "react"
import "./ContactForm.css"

function ContactForm({ veiculoSelecionado }) {
  const [formulario, setFormulario] = useState({
    nome: "",
    email: "",
    cidade: ""
  })

  const [enviado, setEnviado] = useState(false)

  useEffect(() => {
    setEnviado(false)
  }, [veiculoSelecionado])

  function atualizarCampo(evento) {
    const { name, value } = evento.target

    setFormulario({
      ...formulario,
      [name]: value
    })
  }

  async function enviarFormulario(evento) {
    const resposta = await fetch()
    evento.preventDefault()

    if (
      formulario.nome.trim() === "" ||
      formulario.email.trim() === "" ||
      formulario.cidade.trim() === ""
    ) {
      alert("Preencha todos os campos antes de enviar.")
      return
    }

    setEnviado(true)
  }

  return (
    <section className="contato" id="contato">
      <div className="contato-introducao">
        <p className="rotulo">Contato</p>

        <h2>Receba mais informações sobre uma oferta.</h2>

        <p>
          Escolha um veículo no catálogo e preencha seus dados. Este é um
          formulário demonstrativo: nenhuma informação será enviada para um
          servidor.
        </p>
      </div>

      <div className="contato-painel">
        {!veiculoSelecionado && (
          <div className="contato-vazio">
            <strong>Nenhum modelo selecionado.</strong>
            <p>Clique em “Tenho interesse” em um dos cards acima.</p>
          </div>
        )}

        {veiculoSelecionado && !enviado && (
          <form onSubmit={enviarFormulario}>
            <div className="modelo-selecionado">
              <span>Modelo selecionado</span>
              <strong>{veiculoSelecionado.modelo}</strong>
            </div>

            <label>
              Nome
              <input
                type="text"
                name="nome"
                value={formulario.nome}
                onChange={atualizarCampo}
                placeholder="Digite seu nome"
              />
            </label>

            <label>
              Email
              <input
                type="email"
                name="email"
                value={formulario.email}
                onChange={atualizarCampo}
                placeholder="Digite seu email"
              />
            </label>

            <label>
              Cidade
              <input
                type="text"
                name="cidade"
                value={formulario.cidade}
                onChange={atualizarCampo}
                placeholder="Digite sua cidade"
              />
            </label>

            <button type="submit">Enviar interesse</button>
          </form>
        )}

        {veiculoSelecionado && enviado && (
          <div className="mensagem-sucesso">
            <span>✓</span>
            <h3>Interesse registrado!</h3>
            <p>
              Obrigado, {formulario.nome}. Em breve entraremos em contato sobre
              o {veiculoSelecionado.modelo}.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default ContactForm
