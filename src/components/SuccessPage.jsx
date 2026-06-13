import { useNavigate } from 'react-router-dom'

export default function SuccessPage() {
  const navigate = useNavigate()

  return (
    <div className="success-wrapper">
      <div className="success-card">
        <div className="success-icon">✓</div>
        <h2>Cadastro enviado!</h2>
        <p>
          Obrigado por preencher a ficha. Suas informações foram salvas com sucesso.
          Em breve a <strong>Keity Castro</strong> entrará em contato para agendar
          o primeiro atendimento.
        </p>
        <img src="/logo-circular.jpeg" alt="Canil Castro" style={{ width: 80, height: 80, borderRadius: '50%', margin: '0 auto 24px', display: 'block', objectFit: 'contain' }} />
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Voltar ao início
        </button>
      </div>
    </div>
  )
}
