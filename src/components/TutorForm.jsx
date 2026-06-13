import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createSubmission } from '../api.js'

const STEPS = [
  { id: 1, label: 'Tutor' },
  { id: 2, label: 'Família' },
  { id: 3, label: 'O Cão' },
  { id: 4, label: 'Comportamento' },
  { id: 5, label: 'Rotina' },
  { id: 6, label: 'Saúde' },
  { id: 7, label: 'Expectativas' },
]

const BLANK = {
  nomeCompleto: '', cpfRg: '', dataNascTutor: '', profissao: '',
  email: '', instagram: '', endereco: '', telefone: '',
  comoConheceu: '', indicacao: '',
  quemMoraEmCasa: '', haCriancas: '', criancasNomeIdade: '',
  haIdosos: '', outrosAnimais: '', outrosAnimaisDesc: '',
  quemPasseia: '', quemDecide: '',
  nomeCao: '', dataNascCao: '', gotchaDay: '', apelidos: '',
  comoNomeFoiEscolhido: '', primeiraCoisa: '', maniaEngraçada: '',
  fazRir: '', melhorQualidade: '', gostamFazerJuntos: '', historiaEspecial: '',
  situacoesDesconfortavel: '', reacaoQuandoAlguem: '',
  protegeAlgo: '', comoDemonstraProtecao: '', recompensa: '',
  interacoesAnimais: '', interacoesHumanos: '',
  comportamentoPasseio: '', comportamentoSozinho: '',
  historicaAgressao: '', contarAgressao: '',
  tentouFugir: '', motivoFuga: '', contarFuga: '', comportamentoDesafiador: '',
  acompanhamentoVet: '', nomeVet: '', clinicaVet: '', telefoneClinica: '',
  cidadeBairroClinica: '', medicamentoContinuo: '', qualMedicamento: '',
  frequenciaMedicamento: '', orientacaoMedicamento: '',
  restricaoAlimentar: '', explicacaoRestricao: '', alimentosProibidos: '',
  cirurgias: '', sequelasCirurgia: '',
  planoSaude: '', qualPlano: '', numeroCarteirinha: '', telefoneAtendimento: '',
  antiRabicaAplicada: '', dataAntiRabica: '',
  v8V10Aplicada: '', dataV8V10: '',
  outrasVacinas: '', quaisOutrasVacinas: '',
  expectativas: '', informacaoImportante: '',
  observacoes: '', nomeContatoAlt: '', telefoneContatoAlt: '', grauParentesco: '',
  recomendacaoVetPasseio: '',
}

function Field({ label, required, hint, children, full, error }) {
  return (
    <div className={`field${full ? ' field-full' : ''}`}>
      <label>
        {label}
        {required && <span className="req">*</span>}
        {!required && <span className="opt">(opcional)</span>}
      </label>
      {children}
      {error && <span className="field-error">{error}</span>}
      {hint && <span className="field-hint">{hint}</span>}
    </div>
  )
}

function Radio({ value, current, onChange, label }) {
  return (
    <label className={`radio-option${current === value ? ' selected' : ''}`}>
      <input type="radio" value={value} checked={current === value} onChange={() => onChange(value)} />
      <span className="radio-dot" />
      {label}
    </label>
  )
}

function RadioGroup({ value, onChange, options }) {
  return (
    <div className="radio-group">
      {options.map(opt => (
        <Radio key={opt.value} value={opt.value} current={value} onChange={onChange} label={opt.label} />
      ))}
    </div>
  )
}

export default function TutorForm() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [data, setData] = useState(BLANK)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const set = (field) => (e) => setData(d => ({ ...d, [field]: e.target ? e.target.value : e }))

  function validate(currentStep) {
    const e = {}
    if (currentStep === 1) {
      if (!data.nomeCompleto.trim()) e.nomeCompleto = 'Campo obrigatório'
      if (!data.cpfRg.trim()) e.cpfRg = 'Campo obrigatório'
      if (!data.dataNascTutor) e.dataNascTutor = 'Campo obrigatório'
      if (!data.email.trim()) e.email = 'Campo obrigatório'
      if (!data.endereco.trim()) e.endereco = 'Campo obrigatório'
      if (!data.telefone.trim()) e.telefone = 'Campo obrigatório'
      if (!data.comoConheceu) e.comoConheceu = 'Campo obrigatório'
    }
    if (currentStep === 2) {
      if (!data.quemMoraEmCasa.trim()) e.quemMoraEmCasa = 'Campo obrigatório'
      if (!data.haCriancas) e.haCriancas = 'Selecione uma opção'
      if (!data.haIdosos) e.haIdosos = 'Selecione uma opção'
      if (!data.quemPasseia.trim()) e.quemPasseia = 'Campo obrigatório'
      if (!data.quemDecide.trim()) e.quemDecide = 'Campo obrigatório'
    }
    if (currentStep === 3) {
      if (!data.nomeCao.trim()) e.nomeCao = 'Campo obrigatório'
      if (!data.dataNascCao) e.dataNascCao = 'Campo obrigatório'
    }
    if (currentStep === 4) {
      if (!data.situacoesDesconfortavel.trim()) e.situacoesDesconfortavel = 'Campo obrigatório'
      if (!data.interacoesAnimais.trim()) e.interacoesAnimais = 'Campo obrigatório'
      if (!data.interacoesHumanos.trim()) e.interacoesHumanos = 'Campo obrigatório'
    }
    if (currentStep === 6) {
      if (!data.antiRabicaAplicada) e.antiRabicaAplicada = 'Selecione uma opção'
      if (!data.v8V10Aplicada) e.v8V10Aplicada = 'Selecione uma opção'
      if (!data.outrasVacinas) e.outrasVacinas = 'Selecione uma opção'
    }
    return e
  }

  function next() {
    const e = validate(step)
    if (Object.keys(e).length > 0) { setErrors(e); window.scrollTo({ top: 0, behavior: 'smooth' }); return }
    setErrors({})
    setStep(s => s + 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function prev() {
    setErrors({})
    setStep(s => s - 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function submit() {
    const e = validate(7)
    if (Object.keys(e).length > 0) { setErrors(e); return }

    setSubmitting(true)
    setSubmitError('')
    try {
      await createSubmission(data)
      navigate('/sucesso')
    } catch {
      setSubmitError('Erro ao enviar o cadastro. Verifique sua conexão e tente novamente.')
      setSubmitting(false)
    }
  }

  return (
    <div className="page">
      <div className="hero" style={{ paddingTop: 40, paddingBottom: 32 }}>
        <img src="/logo-circular.jpeg" alt="Canil Castro" className="hero-logo" />
        <div className="hero-eyebrow">Ficha de Cadastro</div>
        <h1>Bem-vindo ao Canil <span>Castro</span></h1>
        <p>Preencha as informações abaixo para que possamos conhecer melhor você e seu cão. Campos marcados com <strong style={{ color: 'var(--color-accent)' }}>*</strong> são obrigatórios.</p>
      </div>

      {/* Stepper */}
      <div className="stepper">
        {STEPS.map((s, i) => (
          <div key={s.id} className="step-item">
            <div className={`step-dot${step === s.id ? ' active' : step > s.id ? ' done' : ''}`}>
              {step > s.id ? '✓' : s.id}
            </div>
            <span className={`step-label${step === s.id ? ' active' : ''}`}>{s.label}</span>
            {i < STEPS.length - 1 && <div className={`step-line${step > s.id ? ' done' : ''}`} />}
          </div>
        ))}
      </div>

      <div className="card">
        {/* STEP 1 — Tutor */}
        {step === 1 && (
          <>
            <div className="section-header">
              <h2>Sobre o Tutor</h2>
              <p>Suas informações pessoais para cadastro e contato.</p>
            </div>
            <div className="form-grid">
              <Field label="Nome Completo" required error={errors.nomeCompleto}>
                <input value={data.nomeCompleto} onChange={set('nomeCompleto')} className={errors.nomeCompleto ? 'error' : ''} placeholder="Seu nome completo" />
              </Field>
              <Field label="CPF / RG" required error={errors.cpfRg}>
                <input value={data.cpfRg} onChange={set('cpfRg')} className={errors.cpfRg ? 'error' : ''} placeholder="000.000.000-00" />
              </Field>
              <Field label="Data de Nascimento" required error={errors.dataNascTutor}>
                <input type="date" value={data.dataNascTutor} onChange={set('dataNascTutor')} className={errors.dataNascTutor ? 'error' : ''} />
              </Field>
              <Field label="Profissão">
                <input value={data.profissao} onChange={set('profissao')} placeholder="Sua profissão" />
              </Field>
              <Field label="E-mail" required error={errors.email}>
                <input type="email" value={data.email} onChange={set('email')} className={errors.email ? 'error' : ''} placeholder="seu@email.com" />
              </Field>
              <Field label="Instagram">
                <input value={data.instagram} onChange={set('instagram')} placeholder="@seuperfil" />
              </Field>
              <Field label="Endereço Completo" required full error={errors.endereco}>
                <textarea value={data.endereco} onChange={set('endereco')} className={errors.endereco ? 'error' : ''} placeholder="Rua, número, bairro, cidade, estado" rows={2} />
              </Field>
              <Field label="Telefone Principal" required error={errors.telefone}>
                <input type="tel" value={data.telefone} onChange={set('telefone')} className={errors.telefone ? 'error' : ''} placeholder="(00) 00000-0000" />
              </Field>
              <Field label="Como conheceu o meu trabalho?" required error={errors.comoConheceu}>
                <select value={data.comoConheceu} onChange={set('comoConheceu')} className={errors.comoConheceu ? 'error' : ''}>
                  <option value="">Selecione...</option>
                  <option value="Instagram">Instagram</option>
                  <option value="Facebook">Facebook</option>
                  <option value="Google">Google</option>
                  <option value="Indicação">Indicação de alguém</option>
                  <option value="Outros">Outros</option>
                </select>
              </Field>
              <Field label="Se foi por indicação, você se lembra de quem?">
                <input value={data.indicacao} onChange={set('indicacao')} placeholder="Nome da pessoa" disabled={data.comoConheceu !== 'Indicação'} style={{ opacity: data.comoConheceu !== 'Indicação' ? 0.4 : 1 }} />
              </Field>
            </div>
          </>
        )}

        {/* STEP 2 — Família */}
        {step === 2 && (
          <>
            <div className="section-header">
              <h2>Sobre a Família</h2>
              <p>Informações sobre o ambiente em que seu cão vive.</p>
            </div>
            <div className="form-grid cols-1">
              <Field label="Quem mora na casa?" required error={errors.quemMoraEmCasa} hint="Liste todos os moradores">
                <textarea value={data.quemMoraEmCasa} onChange={set('quemMoraEmCasa')} className={errors.quemMoraEmCasa ? 'error' : ''} placeholder="Ex: João (pai), Maria (mãe), Pedro (filho, 10 anos)..." rows={3} />
              </Field>
              <Field label="Há crianças na casa?" required error={errors.haCriancas}>
                <RadioGroup value={data.haCriancas} onChange={set('haCriancas')} options={[{ value: 'Sim', label: 'Sim' }, { value: 'Não', label: 'Não' }]} />
                {data.haCriancas === 'Sim' && (
                  <div className="conditional-field">
                    <Field label="Qual é o nome e a idade de cada criança?">
                      <textarea value={data.criancasNomeIdade} onChange={set('criancasNomeIdade')} placeholder="Ex: Ana, 5 anos; Carlos, 8 anos" rows={2} />
                    </Field>
                  </div>
                )}
              </Field>
              <Field label="Há idosos na casa?" required error={errors.haIdosos}>
                <RadioGroup value={data.haIdosos} onChange={set('haIdosos')} options={[{ value: 'Sim', label: 'Sim' }, { value: 'Não', label: 'Não' }]} />
              </Field>
              <Field label="Há outros animais na casa?" required>
                <RadioGroup value={data.outrosAnimais} onChange={set('outrosAnimais')} options={[{ value: 'Sim', label: 'Sim' }, { value: 'Não', label: 'Não' }]} />
                {data.outrosAnimais === 'Sim' && (
                  <div className="conditional-field">
                    <Field label="Quais animais?">
                      <textarea value={data.outrosAnimaisDesc} onChange={set('outrosAnimaisDesc')} placeholder="Ex: 1 gato, 1 outro cachorro (raça, nome...)" rows={2} />
                    </Field>
                  </div>
                )}
              </Field>
              <Field label="Quem costuma passear com o cão?" required error={errors.quemPasseia}>
                <input value={data.quemPasseia} onChange={set('quemPasseia')} className={errors.quemPasseia ? 'error' : ''} placeholder="Ex: Principalmente eu, às vezes meu filho" />
              </Field>
              <Field label="Quem toma as decisões sobre o cão?" required error={errors.quemDecide}>
                <input value={data.quemDecide} onChange={set('quemDecide')} className={errors.quemDecide ? 'error' : ''} placeholder="Ex: Eu, junto com meu cônjuge" />
              </Field>
            </div>
          </>
        )}

        {/* STEP 3 — Cão */}
        {step === 3 && (
          <>
            <div className="section-header">
              <h2>Sobre o Cão</h2>
              <p>Nos conte tudo sobre o seu melhor amigo!</p>
            </div>
            <div className="form-grid">
              <Field label="Nome do Cão" required error={errors.nomeCao}>
                <input value={data.nomeCao} onChange={set('nomeCao')} className={errors.nomeCao ? 'error' : ''} placeholder="Como você chama seu cão?" />
              </Field>
              <Field label="Data de Nascimento" required error={errors.dataNascCao}>
                <input type="date" value={data.dataNascCao} onChange={set('dataNascCao')} className={errors.dataNascCao ? 'error' : ''} />
              </Field>
              <Field label="Gotcha Day">
                <input type="date" value={data.gotchaDay} onChange={set('gotchaDay')} />
              </Field>
              <Field label="Apelidos">
                <input value={data.apelidos} onChange={set('apelidos')} placeholder="Apelidos que você usa" />
              </Field>
              <Field label="Como o nome foi escolhido?" full>
                <textarea value={data.comoNomeFoiEscolhido} onChange={set('comoNomeFoiEscolhido')} placeholder="Conte a história do nome..." rows={2} />
              </Field>
              <Field label="Qual foi a primeira coisa que fez você se apaixonar por ele?" full>
                <textarea value={data.primeiraCoisa} onChange={set('primeiraCoisa')} placeholder="O que te conquistou..." rows={2} />
              </Field>
              <Field label="Qual é a mania mais engraçada dele?" full>
                <textarea value={data.maniaEngraçada} onChange={set('maniaEngraçada')} placeholder="Aquele comportamento único e característico..." rows={2} />
              </Field>
              <Field label="O que ele faz que sempre faz vocês rirem?" full>
                <textarea value={data.fazRir} onChange={set('fazRir')} placeholder="Aquele momento que sempre dá risada..." rows={2} />
              </Field>
              <Field label="Qual é a melhor qualidade dele?" full>
                <textarea value={data.melhorQualidade} onChange={set('melhorQualidade')} placeholder="O que você mais admira nele..." rows={2} />
              </Field>
              <Field label="O que vocês mais gostam de fazer juntos?" full>
                <textarea value={data.gostamFazerJuntos} onChange={set('gostamFazerJuntos')} placeholder="Passear, brincar, assistir TV juntos..." rows={2} />
              </Field>
              <Field label="Existe alguma história especial que você gostaria que eu soubesse?" full>
                <textarea value={data.historiaEspecial} onChange={set('historiaEspecial')} placeholder="Algo que ajude a entender melhor vocês dois..." rows={3} />
              </Field>
            </div>
          </>
        )}

        {/* STEP 4 — Comportamento */}
        {step === 4 && (
          <>
            <div className="section-header">
              <h2>Comportamento do Cão</h2>
              <p>Essas informações são fundamentais para planejar o adestramento.</p>
            </div>
            <div className="form-grid cols-1">
              <Field label="Situações que deixam seu cão desconfortável, assustado ou preocupado?" required error={errors.situacoesDesconfortavel} hint="Seja o mais detalhado possível">
                <textarea value={data.situacoesDesconfortavel} onChange={set('situacoesDesconfortavel')} className={errors.situacoesDesconfortavel ? 'error' : ''} placeholder="Ex: Barulhos altos, visitas desconhecidas, veterinário..." rows={3} />
              </Field>
              <Field label="Como seu cão costuma reagir quando alguém se aproxima, entra em casa ou tenta tocar nele?" hint="Descreva o comportamento nas diferentes situações">
                <textarea value={data.reacaoQuandoAlguem} onChange={set('reacaoQuandoAlguem')} placeholder="Ex: Late muito, corre para esconder, fica agitado..." rows={3} />
              </Field>
              <Field label="Seu cão costuma proteger algo que considera muito importante?">
                <RadioGroup value={data.protegeAlgo} onChange={set('protegeAlgo')} options={[{ value: 'Sim', label: 'Sim' }, { value: 'Não', label: 'Não' }, { value: 'Às vezes', label: 'Às vezes' }]} />
                {(data.protegeAlgo === 'Sim' || data.protegeAlgo === 'Às vezes') && (
                  <div className="conditional-field">
                    <Field label="Como ele demonstra isso?">
                      <textarea value={data.comoDemonstraProtecao} onChange={set('comoDemonstraProtecao')} placeholder="Ex: Rosna, late, coloca o corpo na frente do objeto..." rows={2} />
                    </Field>
                  </div>
                )}
              </Field>
              <Field label="Existe alguma comida, petisco ou brinquedo que ele ame e que podemos usar como recompensa?">
                <textarea value={data.recompensa} onChange={set('recompensa')} placeholder="Ex: Frango, biscoitinho de fígado, bolinha..." rows={2} />
              </Field>
              <Field label="Como é o comportamento com outros animais?" required error={errors.interacoesAnimais} hint="Cães, gatos, outros bichos">
                <textarea value={data.interacoesAnimais} onChange={set('interacoesAnimais')} className={errors.interacoesAnimais ? 'error' : ''} placeholder="Ex: Fica agitado, ignora, quer brincar, late, ataca..." rows={3} />
              </Field>
              <Field label="Como é o comportamento com humanos?" required error={errors.interacoesHumanos} hint="Com conhecidos, estranhos, crianças, homens, mulheres">
                <textarea value={data.interacoesHumanos} onChange={set('interacoesHumanos')} className={errors.interacoesHumanos ? 'error' : ''} placeholder="Ex: Muito carinhoso com todos, desconfiado com estranhos..." rows={3} />
              </Field>
            </div>
          </>
        )}

        {/* STEP 5 — Rotina */}
        {step === 5 && (
          <>
            <div className="section-header">
              <h2>Rotina e Histórico</h2>
              <p>Passeios, comportamento sozinho e histórico importante.</p>
            </div>
            <div className="form-grid cols-1">
              <Field label="Durante os passeios, seu cão..." hint="Puxa a guia? Late para outros cães? É tranquilo?">
                <textarea value={data.comportamentoPasseio} onChange={set('comportamentoPasseio')} placeholder="Descreva como ele se comporta durante os passeios..." rows={3} />
              </Field>
              <Field label="Quando fica sozinho em casa..." hint="Como ele fica? Destrói coisas? Fica ansioso?">
                <textarea value={data.comportamentoSozinho} onChange={set('comportamentoSozinho')} placeholder="Descreva como ele se comporta quando está sozinho..." rows={3} />
              </Field>
              <div className="divider" />
              <Field label="Histórico de Agressão — Seu cão já mordeu, rosnado com intenção ou ameaçou alguém?">
                <RadioGroup value={data.historicaAgressao} onChange={set('historicaAgressao')} options={[{ value: 'Sim', label: 'Sim' }, { value: 'Não', label: 'Não' }]} />
                {data.historicaAgressao === 'Sim' && (
                  <div className="conditional-field">
                    <Field label="Conte o que aconteceu">
                      <textarea value={data.contarAgressao} onChange={set('contarAgressao')} placeholder="Quem foi envolvido, o que desencadeou, qual foi a gravidade..." rows={3} />
                    </Field>
                  </div>
                )}
              </Field>
              <div className="divider" />
              <Field label="Fuga — Seu cão já tentou fugir ou escapar?">
                <RadioGroup value={data.tentouFugir} onChange={set('tentouFugir')} options={[{ value: 'Sim', label: 'Sim' }, { value: 'Não', label: 'Não' }]} />
                {data.tentouFugir === 'Sim' && (
                  <div className="conditional-field" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <Field label="O que motivou a fuga?">
                      <input value={data.motivoFuga} onChange={set('motivoFuga')} placeholder="Ex: Barulho, outro animal, portão aberto..." />
                    </Field>
                    <Field label="Conte um pouco mais">
                      <textarea value={data.contarFuga} onChange={set('contarFuga')} placeholder="Como aconteceu, qual foi o desfecho..." rows={2} />
                    </Field>
                  </div>
                )}
              </Field>
              <Field label="Existe algum comportamento que você considera desafiador ou que gostaria muito de melhorar?">
                <textarea value={data.comportamentoDesafiador} onChange={set('comportamentoDesafiador')} placeholder="O que mais te preocupa no comportamento dele hoje..." rows={3} />
              </Field>
            </div>
          </>
        )}

        {/* STEP 6 — Saúde */}
        {step === 6 && (
          <>
            <div className="section-header">
              <h2>Saúde e Vacinas</h2>
              <p>Informações veterinárias e de saúde do seu cão.</p>
            </div>
            <div className="form-grid cols-1">
              <Field label="Seu cão possui acompanhamento veterinário regular?">
                <RadioGroup value={data.acompanhamentoVet} onChange={set('acompanhamentoVet')} options={[{ value: 'Sim', label: 'Sim' }, { value: 'Não', label: 'Não' }]} />
                {data.acompanhamentoVet === 'Sim' && (
                  <div className="conditional-field">
                    <div className="form-grid">
                      <Field label="Nome do veterinário">
                        <input value={data.nomeVet} onChange={set('nomeVet')} placeholder="Dr(a). Nome" />
                      </Field>
                      <Field label="Nome da clínica veterinária">
                        <input value={data.clinicaVet} onChange={set('clinicaVet')} placeholder="Nome da clínica" />
                      </Field>
                      <Field label="Telefone da clínica">
                        <input type="tel" value={data.telefoneClinica} onChange={set('telefoneClinica')} placeholder="(00) 0000-0000" />
                      </Field>
                      <Field label="Cidade / Bairro da clínica">
                        <input value={data.cidadeBairroClinica} onChange={set('cidadeBairroClinica')} placeholder="Bairro, Cidade" />
                      </Field>
                    </div>
                  </div>
                )}
              </Field>
              <Field label="Seu cão utiliza algum medicamento de uso contínuo?">
                <RadioGroup value={data.medicamentoContinuo} onChange={set('medicamentoContinuo')} options={[{ value: 'Sim', label: 'Sim' }, { value: 'Não', label: 'Não' }]} />
                {data.medicamentoContinuo === 'Sim' && (
                  <div className="conditional-field" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <Field label="Qual(is) medicamento(s)?">
                      <input value={data.qualMedicamento} onChange={set('qualMedicamento')} placeholder="Nome do medicamento, dose" />
                    </Field>
                    <Field label="Frequência e horário de administração">
                      <input value={data.frequenciaMedicamento} onChange={set('frequenciaMedicamento')} placeholder="Ex: 1x ao dia, às 8h" />
                    </Field>
                    <Field label="Orientação importante sobre esse medicamento">
                      <textarea value={data.orientacaoMedicamento} onChange={set('orientacaoMedicamento')} placeholder="Algo que devo saber ou observar..." rows={2} />
                    </Field>
                  </div>
                )}
              </Field>
              <Field label="Seu cão possui restrição alimentar, alergia ou condição de saúde especial?">
                <RadioGroup value={data.restricaoAlimentar} onChange={set('restricaoAlimentar')} options={[{ value: 'Sim', label: 'Sim' }, { value: 'Não', label: 'Não' }]} />
                {data.restricaoAlimentar === 'Sim' && (
                  <div className="conditional-field" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <Field label="Explique">
                      <textarea value={data.explicacaoRestricao} onChange={set('explicacaoRestricao')} placeholder="Descreva a condição..." rows={2} />
                    </Field>
                    <Field label="Alimentos proibidos">
                      <input value={data.alimentosProibidos} onChange={set('alimentosProibidos')} placeholder="Ex: frango, corante artificial..." />
                    </Field>
                  </div>
                )}
              </Field>
              <Field label="Seu cão já passou por algum procedimento cirúrgico?">
                <RadioGroup value={data.cirurgias} onChange={set('cirurgias')} options={[{ value: 'Sim', label: 'Sim' }, { value: 'Não', label: 'Não' }]} />
                {data.cirurgias === 'Sim' && (
                  <div className="conditional-field">
                    <Field label="Existe alguma sequela ou cuidado permanente?">
                      <textarea value={data.sequelasCirurgia} onChange={set('sequelasCirurgia')} placeholder="Descreva o procedimento e os cuidados necessários..." rows={2} />
                    </Field>
                  </div>
                )}
              </Field>
              <Field label="Seu cão possui plano de saúde pet?">
                <RadioGroup value={data.planoSaude} onChange={set('planoSaude')} options={[{ value: 'Sim', label: 'Sim' }, { value: 'Não', label: 'Não' }]} />
                {data.planoSaude === 'Sim' && (
                  <div className="conditional-field">
                    <div className="form-grid">
                      <Field label="Qual plano?">
                        <input value={data.qualPlano} onChange={set('qualPlano')} placeholder="Nome do plano" />
                      </Field>
                      <Field label="Número da carteirinha">
                        <input value={data.numeroCarteirinha} onChange={set('numeroCarteirinha')} placeholder="Número (opcional)" />
                      </Field>
                    </div>
                  </div>
                )}
              </Field>

              <div className="divider" />
              <div style={{ fontWeight: 600, fontSize: 16, letterSpacing: -0.3, marginBottom: -8 }}>Vacinas</div>

              <Field label="Antirrábica aplicada?" required error={errors.antiRabicaAplicada}>
                <RadioGroup value={data.antiRabicaAplicada} onChange={set('antiRabicaAplicada')} options={[{ value: 'Sim', label: 'Sim' }, { value: 'Não', label: 'Não' }]} />
              </Field>
              {data.antiRabicaAplicada === 'Sim' && (
                <Field label="Data da última antirrábica">
                  <input type="date" value={data.dataAntiRabica} onChange={set('dataAntiRabica')} style={{ maxWidth: 200 }} />
                </Field>
              )}
              <Field label="V8 / V10 aplicada?" required error={errors.v8V10Aplicada}>
                <RadioGroup value={data.v8V10Aplicada} onChange={set('v8V10Aplicada')} options={[{ value: 'Sim', label: 'Sim' }, { value: 'Não', label: 'Não' }]} />
              </Field>
              {data.v8V10Aplicada === 'Sim' && (
                <Field label="Data da última V8/V10">
                  <input type="date" value={data.dataV8V10} onChange={set('dataV8V10')} style={{ maxWidth: 200 }} />
                </Field>
              )}
              <Field label="Possui outras vacinas?" required error={errors.outrasVacinas}>
                <RadioGroup value={data.outrasVacinas} onChange={set('outrasVacinas')} options={[{ value: 'Sim', label: 'Sim' }, { value: 'Não', label: 'Não' }]} />
                {data.outrasVacinas === 'Sim' && (
                  <div className="conditional-field">
                    <Field label="Quais?">
                      <input value={data.quaisOutrasVacinas} onChange={set('quaisOutrasVacinas')} placeholder="Ex: Gripe canina, Leptospirose..." />
                    </Field>
                  </div>
                )}
              </Field>
            </div>
          </>
        )}

        {/* STEP 7 — Expectativas + Emergência */}
        {step === 7 && (
          <>
            <div className="section-header">
              <h2>Expectativas e Contato de Emergência</h2>
              <p>Nos ajude a entender seus objetivos e deixe um contato alternativo.</p>
            </div>
            <div className="form-grid cols-1">
              <Field label='Se daqui a 6 meses você pudesse olhar para trás e dizer: "Valeu a pena porque..." — o que precisaria ter acontecido?'>
                <textarea value={data.expectativas} onChange={set('expectativas')} placeholder="Descreva o resultado ideal que você espera..." rows={3} />
              </Field>
              <Field label="Existe alguma informação sobre saúde, comportamento ou rotina que você considera importante e que não foi perguntada?" required>
                <textarea value={data.informacaoImportante} onChange={set('informacaoImportante')} placeholder="Qualquer informação relevante que queira compartilhar..." rows={3} />
              </Field>
              <Field label="Seu cão possui alguma recomendação veterinária que devo respeitar durante passeios ou atividades físicas?">
                <textarea value={data.recomendacaoVetPasseio} onChange={set('recomendacaoVetPasseio')} placeholder="Ex: Não pode correr muito, limite de tempo de atividade..." rows={2} />
              </Field>

              <div className="divider" />
              <div style={{ fontWeight: 600, fontSize: 16, letterSpacing: -0.3, marginBottom: -8 }}>Contato de Emergência</div>

              <div className="form-grid">
                <Field label="Nome do contato alternativo">
                  <input value={data.nomeContatoAlt} onChange={set('nomeContatoAlt')} placeholder="Nome completo" />
                </Field>
                <Field label="Telefone">
                  <input type="tel" value={data.telefoneContatoAlt} onChange={set('telefoneContatoAlt')} placeholder="(00) 00000-0000" />
                </Field>
                <Field label="Grau de parentesco / relação" full>
                  <input value={data.grauParentesco} onChange={set('grauParentesco')} placeholder="Ex: Cônjuge, irmão(ã), amigo(a)..." />
                </Field>
              </div>

              <Field label="Observações gerais">
                <textarea value={data.observacoes} onChange={set('observacoes')} placeholder="Qualquer observação adicional..." rows={3} />
              </Field>
            </div>
          </>
        )}

        {/* Navigation */}
        <div className="form-nav">
          <span className="step-counter">Etapa {step} de {STEPS.length}</span>
          <div className="form-nav-right">
            {step > 1 && (
              <button className="btn btn-secondary" onClick={prev} disabled={submitting}>Anterior</button>
            )}
            {step < STEPS.length ? (
              <button className="btn btn-primary" onClick={next}>Próxima etapa →</button>
            ) : (
              <>
                {submitError && (
                  <span style={{ fontSize: 13, color: 'var(--color-error)', alignSelf: 'center' }}>
                    {submitError}
                  </span>
                )}
                <button className="btn btn-accent" onClick={submit} disabled={submitting}>
                  {submitting ? 'Enviando...' : 'Enviar cadastro'}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
