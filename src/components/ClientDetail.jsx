import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getSubmission } from '../api.js'

function val(v) {
  if (!v || v === '') return <span className="detail-empty">Não informado</span>
  return v
}

function fmt(iso) {
  if (!iso) return null
  const d = new Date(iso + 'T12:00:00')
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

function calcAge(dobIso) {
  if (!dobIso) return ''
  const dob = new Date(dobIso + 'T12:00:00')
  const diff = Date.now() - dob.getTime()
  const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25))
  if (years < 1) {
    const months = Math.floor(diff / (1000 * 60 * 60 * 24 * 30.4))
    return ` (${months} ${months === 1 ? 'mês' : 'meses'})`
  }
  return ` (${years} ${years === 1 ? 'ano' : 'anos'})`
}

function DItem({ label, value, full }) {
  return (
    <div className={`detail-item${full ? ' full' : ''}`}>
      <label>{label}</label>
      <p>{val(value)}</p>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div className="detail-section">
      <h3>{title}</h3>
      {children}
    </div>
  )
}

function initials(name) {
  if (!name) return '?'
  return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
}

export default function ClientDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [client, setClient] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getSubmission(id)
      .then(setClient)
      .catch(() => setClient(null))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="page" style={{ textAlign: 'center', paddingTop: 80 }}>
        <p style={{ color: 'var(--color-mute)', fontSize: 15 }}>Carregando...</p>
      </div>
    )
  }

  if (!client) {
    return (
      <div className="page">
        <div className="empty-state" style={{ paddingTop: 80 }}>
          <h3>Cadastro não encontrado</h3>
          <p>Este cadastro pode ter sido removido.</p>
          <button className="btn btn-secondary" style={{ marginTop: 20 }} onClick={() => navigate('/admin')}>
            Voltar ao painel
          </button>
        </div>
      </div>
    )
  }

  const c = client

  return (
    <div className="page-wide" style={{ maxWidth: 900 }}>
      {/* Header */}
      <button className="btn btn-ghost btn-sm" style={{ marginBottom: 20 }} onClick={() => navigate('/admin')}>
        ← Voltar ao painel
      </button>

      <div className="client-header">
        <div className="client-avatar">{initials(c.nomeCompleto)}</div>
        <div className="client-header-info">
          <h1>{c.nomeCompleto || 'Sem nome'}</h1>
          <p>Tutor de <strong>{c.nomeCao || '?'}</strong> · Cadastrado em {new Date(c.createdAt).toLocaleDateString('pt-BR')}</p>
        </div>
        <div className="client-header-actions">
          {c.email && (
            <a href={`mailto:${c.email}`} className="btn btn-secondary btn-sm">
              Enviar e-mail
            </a>
          )}
          {c.telefone && (
            <a href={`tel:${c.telefone}`} className="btn btn-accent btn-sm">
              Ligar
            </a>
          )}
          {c.telefone && (
            <a href={`https://wa.me/55${c.telefone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
              WhatsApp
            </a>
          )}
        </div>
      </div>

      {/* Contact cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, marginBottom: 32 }}>
        {c.telefone && (
          <div className="contact-row">
            <div className="contact-row-icon">📞</div>
            <div className="contact-row-info">
              <span>Telefone</span>
              <strong>{c.telefone}</strong>
            </div>
          </div>
        )}
        {c.email && (
          <div className="contact-row">
            <div className="contact-row-icon">✉️</div>
            <div className="contact-row-info">
              <span>E-mail</span>
              <strong>{c.email}</strong>
            </div>
          </div>
        )}
        {c.instagram && (
          <div className="contact-row">
            <div className="contact-row-icon">📸</div>
            <div className="contact-row-info">
              <span>Instagram</span>
              <strong>{c.instagram}</strong>
            </div>
          </div>
        )}
      </div>

      {/* Detail sections */}
      <div className="card">
        <Section title="Dados do Tutor">
          <div className="detail-grid cols-3">
            <DItem label="Nome Completo" value={c.nomeCompleto} />
            <DItem label="CPF / RG" value={c.cpfRg} />
            <DItem label="Data de Nascimento" value={fmt(c.dataNascTutor)} />
            <DItem label="Profissão" value={c.profissao} />
            <DItem label="Telefone" value={c.telefone} />
            <DItem label="E-mail" value={c.email} />
            <DItem label="Instagram" value={c.instagram} />
            <DItem label="Como conheceu" value={c.comoConheceu} />
            <DItem label="Indicação de" value={c.indicacao} />
            <DItem label="Endereço" value={c.endereco} full />
          </div>
        </Section>

        <div className="divider" />

        <Section title="Sobre a Família">
          <div className="detail-grid">
            <DItem label="Quem mora na casa" value={c.quemMoraEmCasa} full />
            <DItem label="Há crianças?" value={c.haCriancas} />
            <DItem label="Crianças (nome e idade)" value={c.criancasNomeIdade} />
            <DItem label="Há idosos?" value={c.haIdosos} />
            <DItem label="Outros animais?" value={c.outrosAnimais} />
            <DItem label="Detalhes outros animais" value={c.outrosAnimaisDesc} />
            <DItem label="Quem passeia com o cão?" value={c.quemPasseia} />
            <DItem label="Quem decide sobre o cão?" value={c.quemDecide} />
          </div>
        </Section>

        <div className="divider" />

        <Section title={`Sobre o Cão — ${c.nomeCao || '?'}`}>
          <div className="detail-grid cols-3">
            <DItem label="Nome" value={c.nomeCao} />
            <DItem label="Nascimento" value={fmt(c.dataNascCao) ? `${fmt(c.dataNascCao)}${calcAge(c.dataNascCao)}` : null} />
            <DItem label="Gotcha Day" value={fmt(c.gotchaDay)} />
            <DItem label="Apelidos" value={c.apelidos} />
            <DItem label="Como o nome foi escolhido?" value={c.comoNomeFoiEscolhido} full />
            <DItem label="O que te conquistou?" value={c.primeiraCoisa} full />
            <DItem label="Mania engraçada" value={c.maniaEngraçada} full />
            <DItem label="O que faz vocês rirem?" value={c.fazRir} full />
            <DItem label="Melhor qualidade" value={c.melhorQualidade} full />
            <DItem label="O que fazem juntos?" value={c.gostamFazerJuntos} full />
            <DItem label="História especial" value={c.historiaEspecial} full />
          </div>
        </Section>

        <div className="divider" />

        <Section title="Comportamento">
          <div className="detail-grid">
            <DItem label="Situações de desconforto" value={c.situacoesDesconfortavel} full />
            <DItem label="Reação quando alguém se aproxima" value={c.reacaoQuandoAlguem} full />
            <DItem label="Protege algo?" value={c.protegeAlgo} />
            <DItem label="Como demonstra proteção?" value={c.comoDemonstraProtecao} />
            <DItem label="Recompensas favoritas" value={c.recompensa} full />
            <DItem label="Interações com animais" value={c.interacoesAnimais} full />
            <DItem label="Interações com humanos" value={c.interacoesHumanos} full />
          </div>
        </Section>

        <div className="divider" />

        <Section title="Rotina e Histórico">
          <div className="detail-grid">
            <DItem label="Comportamento no passeio" value={c.comportamentoPasseio} full />
            <DItem label="Comportamento sozinho em casa" value={c.comportamentoSozinho} full />
            <DItem label="Histórico de agressão?" value={c.historicaAgressao} />
            <DItem label="Detalhes da agressão" value={c.contarAgressao} />
            <DItem label="Tentou fugir?" value={c.tentouFugir} />
            <DItem label="Motivo da fuga" value={c.motivoFuga} />
            <DItem label="Detalhes da fuga" value={c.contarFuga} />
            <DItem label="Comportamentos desafiadores" value={c.comportamentoDesafiador} full />
          </div>
        </Section>

        <div className="divider" />

        <Section title="Saúde">
          <div className="detail-grid cols-3">
            <DItem label="Acompanhamento vet?" value={c.acompanhamentoVet} />
            <DItem label="Veterinário" value={c.nomeVet} />
            <DItem label="Clínica" value={c.clinicaVet} />
            <DItem label="Telefone da clínica" value={c.telefoneClinica} />
            <DItem label="Cidade/Bairro da clínica" value={c.cidadeBairroClinica} />
            <DItem label="Medicamento contínuo?" value={c.medicamentoContinuo} />
            <DItem label="Qual medicamento?" value={c.qualMedicamento} />
            <DItem label="Frequência" value={c.frequenciaMedicamento} />
            <DItem label="Orientação sobre medicamento" value={c.orientacaoMedicamento} full />
            <DItem label="Restrição alimentar?" value={c.restricaoAlimentar} />
            <DItem label="Explicação" value={c.explicacaoRestricao} />
            <DItem label="Alimentos proibidos" value={c.alimentosProibidos} />
            <DItem label="Cirurgias?" value={c.cirurgias} />
            <DItem label="Sequelas / cuidados" value={c.sequelasCirurgia} />
            <DItem label="Plano de saúde pet?" value={c.planoSaude} />
            <DItem label="Qual plano?" value={c.qualPlano} />
            <DItem label="Nº carteirinha" value={c.numeroCarteirinha} />
          </div>
        </Section>

        <div className="divider" />

        <Section title="Vacinas">
          <div className="detail-grid cols-3">
            <DItem label="Antirrábica?" value={c.antiRabicaAplicada} />
            <DItem label="Data antirrábica" value={fmt(c.dataAntiRabica)} />
            <DItem label="" value={null} />
            <DItem label="V8/V10?" value={c.v8V10Aplicada} />
            <DItem label="Data V8/V10" value={fmt(c.dataV8V10)} />
            <DItem label="" value={null} />
            <DItem label="Outras vacinas?" value={c.outrasVacinas} />
            <DItem label="Quais?" value={c.quaisOutrasVacinas} />
          </div>
        </Section>

        <div className="divider" />

        <Section title="Expectativas e Emergência">
          <div className="detail-grid">
            <DItem label="Expectativas (6 meses)" value={c.expectativas} full />
            <DItem label="Informação importante" value={c.informacaoImportante} full />
            <DItem label="Recomendação vet para passeios" value={c.recomendacaoVetPasseio} full />
            <DItem label="Contato alternativo" value={c.nomeContatoAlt} />
            <DItem label="Telefone alternativo" value={c.telefoneContatoAlt} />
            <DItem label="Relação" value={c.grauParentesco} />
            <DItem label="Observações gerais" value={c.observacoes} full />
          </div>
        </Section>
      </div>

      <div style={{ marginTop: 24, display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
        <button className="btn btn-secondary" onClick={() => navigate('/admin')}>← Voltar</button>
        {c.telefone && (
          <a href={`tel:${c.telefone}`} className="btn btn-accent">Ligar para {c.nomeCompleto?.split(' ')[0]}</a>
        )}
        {c.email && (
          <a href={`mailto:${c.email}?subject=Canil Castro — Adestramento&body=Olá ${c.nomeCompleto?.split(' ')[0]},`} className="btn btn-primary">
            Enviar e-mail
          </a>
        )}
      </div>
    </div>
  )
}
