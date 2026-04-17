import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowRight, ArrowLeft, Check, User, Building, FileText, CheckSquare, Sprout, Home } from 'lucide-react'
import { toast } from 'sonner'
import { clearPendingSignup, registerUser } from '../lib/auth'
import { createRequestFromFirstSubmission } from '../lib/dataStore'

type FormData = {
  fullName: string
  documentType: 'cpf' | 'cnpj' | ''
  cpf: string
  email: string
  accountPassword: string
  accountPasswordConfirm: string
  race: string
  gender: string
  phone: string
  institutionType: string
  institutionName: string
  actionPurpose: string
  actionDescription: string
  estimatedDate: string
  seedlingsQuantity: string
  plantingLocation: string
  acceptTerms: boolean
  signerResponsibleData: string
}

const initialForm: FormData = {
  fullName: '',
  documentType: '',
  cpf: '',
  email: '',
  accountPassword: '',
  accountPasswordConfirm: '',
  race: '',
  gender: '',
  phone: '',
  institutionType: '',
  institutionName: '',
  actionPurpose: '',
  actionDescription: '',
  estimatedDate: '',
  seedlingsQuantity: '',
  plantingLocation: '',
  acceptTerms: false,
  signerResponsibleData: '',
}

const steps = [
  { id: 1, name: 'Dados Pessoais', icon: User },
  { id: 2, name: 'Instituição', icon: Building },
  { id: 3, name: 'Sobre a Ação', icon: FileText },
  { id: 4, name: 'Termos', icon: CheckSquare },
] as const

const genderOptions: RadioOption[] = [
  { value: 'Mulher', label: 'Mulher' },
  { value: 'Homem', label: 'Homem' },
  { value: 'Outro', label: 'Outro' },
  { value: 'Prefiro não declarar', label: 'Prefiro não declarar' },
]

const raceOptions: RadioOption[] = [
  { value: 'Amarelo(a)', label: 'Amarelo(a)' },
  { value: 'Branco(a)', label: 'Branco(a)' },
  { value: 'Indígena', label: 'Indígena' },
  { value: 'Pardo(a)', label: 'Pardo(a)' },
  { value: 'Preto(a)', label: 'Preto(a)' },
  { value: 'Prefiro não declarar', label: 'Prefiro não declarar' },
]

const institutionTypeOptions: RadioOption[] = [
  { value: 'Escola pública', label: 'Escola pública' },
  { value: 'Escola privada', label: 'Escola privada' },
  { value: 'ONG (Organização da Sociedade Civil)', label: 'ONG (Organização da Sociedade Civil)' },
  { value: 'Órgão público', label: 'Órgão público' },
  { value: 'Empresa privada', label: 'Empresa privada' },
  { value: 'Projeto ou coletivo independente', label: 'Projeto ou coletivo independente' },
  { value: 'Pessoa física', label: 'Pessoa física' },
  { value: 'Outro (especifique)', label: 'Outro (especifique)' },
]

function isValidEmail(value: string) {
  return /^\S+@\S+\.\S+$/.test(value.trim())
}

function onlyDigits(value: string) {
  return value.replace(/\D/g, '')
}

function isRepeatedDigits(value: string) {
  return /^(\d)\1+$/.test(value)
}

function isValidCPF(value: string) {
  const digits = onlyDigits(value)
  if (digits.length !== 11 || isRepeatedDigits(digits)) return false

  let sum = 0
  for (let i = 0; i < 9; i += 1) {
    sum += Number(digits[i]) * (10 - i)
  }
  let firstCheck = (sum * 10) % 11
  if (firstCheck === 10) firstCheck = 0
  if (firstCheck !== Number(digits[9])) return false

  sum = 0
  for (let i = 0; i < 10; i += 1) {
    sum += Number(digits[i]) * (11 - i)
  }
  let secondCheck = (sum * 10) % 11
  if (secondCheck === 10) secondCheck = 0
  return secondCheck === Number(digits[10])
}

function isValidCNPJ(value: string) {
  const digits = onlyDigits(value)
  if (digits.length !== 14 || isRepeatedDigits(digits)) return false

  const calcCheckDigit = (base: string, weights: number[]) => {
    const sum = base
      .split('')
      .reduce((acc, digit, index) => acc + Number(digit) * weights[index], 0)
    const remainder = sum % 11
    return remainder < 2 ? 0 : 11 - remainder
  }

  const firstWeights = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
  const secondWeights = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]

  const firstCheck = calcCheckDigit(digits.slice(0, 12), firstWeights)
  if (firstCheck !== Number(digits[12])) return false

  const secondCheck = calcCheckDigit(digits.slice(0, 13), secondWeights)
  return secondCheck === Number(digits[13])
}

function extractEmail(value: string) {
  const match = value.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)
  return match ? match[0].toLowerCase() : ''
}

function parsePlantingLocation(value: string) {
  const parts = value
    .split(',')
    .map(part => part.trim())
    .filter(Boolean)

  if (parts.length >= 2) {
    return {
      neighborhood: parts[0],
      city: parts.slice(1).join(', '),
    }
  }

  return {
    neighborhood: '',
    city: value.trim(),
  }
}

export function RequestForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const [form, setForm] = useState<FormData>(initialForm)
  const navigate = useNavigate()

  const updateField = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  const getFieldsForStep = (step: number): (keyof FormData)[] => {
    switch (step) {
      case 1:
        return ['fullName', 'documentType', 'cpf', 'email', 'accountPassword', 'accountPasswordConfirm', 'race', 'gender', 'phone']
      case 2:
        return ['institutionType', 'institutionName']
      case 3:
        return ['actionPurpose', 'actionDescription', 'estimatedDate', 'seedlingsQuantity', 'plantingLocation']
      case 4:
        return ['acceptTerms', 'signerResponsibleData']
      default:
        return []
    }
  }

  const validateStep = (step: number) => {
    const fields = getFieldsForStep(step)

    for (const field of fields) {
      const value = form[field]

      if (typeof value === 'boolean') {
        if (!value) {
          toast.error('Aceite o termo obrigatório para continuar.')
          return false
        }
      } else if (!String(value).trim()) {
        toast.error('Preencha todos os campos obrigatórios desta etapa.')
        return false
      }
    }

    if (step === 3) {
      const quantity = Number(form.seedlingsQuantity)
      if (!Number.isFinite(quantity) || quantity <= 0) {
        toast.error('Informe uma quantidade válida de mudas.')
        return false
      }
    }

    if (step === 1 && !isValidEmail(form.email)) {
      toast.error('Informe um e-mail válido para cadastro e login.')
      return false
    }

    if (step === 1 && form.documentType === 'cpf' && !isValidCPF(form.cpf)) {
      toast.error('Informe um CPF válido.')
      return false
    }

    if (step === 1 && form.documentType === 'cnpj' && !isValidCNPJ(form.cpf)) {
      toast.error('Informe um CNPJ válido.')
      return false
    }

    if (step === 1 && form.accountPassword.length < 6) {
      toast.error('A senha precisa ter pelo menos 6 caracteres.')
      return false
    }

    if (step === 1 && form.accountPassword !== form.accountPasswordConfirm) {
      toast.error('As senhas não coincidem.')
      return false
    }

    if (step === 4 && !extractEmail(form.signerResponsibleData)) {
      toast.error('Informe nome, CPF/CNPJ e um e-mail válido no campo do responsável.')
      return false
    }

    return true
  }

  const nextStep = () => {
    if (!validateStep(currentStep)) return
    if (currentStep < steps.length) {
      setCurrentStep(prev => prev + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const goToStep = (targetStep: number) => {
    if (targetStep === currentStep) return

    if (targetStep < currentStep) {
      setCurrentStep(targetStep)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    for (let step = currentStep; step < targetStep; step += 1) {
      if (!validateStep(step)) return
    }

    setCurrentStep(targetStep)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const onSubmit = () => {
    if (!validateStep(steps.length)) return

    const requesterEmail = form.email.trim().toLowerCase()
    const { neighborhood, city } = parsePlantingLocation(form.plantingLocation)

    createRequestFromFirstSubmission({
      fullName: form.fullName,
      cpf: form.cpf,
      email: requesterEmail,
      phone: form.phone,
      institutionType: form.institutionType,
      institutionName: form.institutionName,
      city,
      neighborhood,
      actionPurpose: form.actionPurpose,
      actionDescription: form.actionDescription,
      estimatedDate: form.estimatedDate,
      seedlingsQuantity: form.seedlingsQuantity,
      plantingLocation: form.plantingLocation,
    })

    registerUser({
      name: form.fullName,
      email: requesterEmail,
      password: form.accountPassword,
    })
    clearPendingSignup()

    toast.success('Solicitação enviada com sucesso!', {
      description: 'Conta criada. Faça login para acompanhar seu pedido.',
    })

    setTimeout(() => navigate('/login'), 800)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto mb-8">
        <Link to="/" className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 mb-6">
          <Home className="w-5 h-5" />
          <span className="font-medium">Voltar para Home</span>
        </Link>

        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center">
            <Sprout className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Solicitação de Mudas - Projeto Árvore Generosa</h1>
            <p className="text-gray-600">Preencha os dados abaixo para fazer sua solicitação</p>
          </div>
        </div>

        <div className="mb-8">
          <div className="flex justify-between mb-2 gap-2">
            {steps.map(step => (
              <div
                key={step.id}
                className={`flex flex-col items-center ${
                  step.id === currentStep ? 'text-emerald-600' : step.id < currentStep ? 'text-emerald-500' : 'text-gray-400'
                }`}
              >
                <button
                  type="button"
                  onClick={() => goToStep(step.id)}
                  aria-label={`Ir para etapa ${step.id}: ${step.name}`}
                  className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all cursor-pointer ${
                    step.id === currentStep
                      ? 'bg-emerald-600 text-white scale-110 shadow-lg'
                      : step.id < currentStep
                        ? 'bg-emerald-500 text-white'
                        : 'bg-gray-200 text-gray-400'
                  }`}
                >
                  {step.id < currentStep ? <Check className="w-6 h-6" /> : <step.icon className="w-6 h-6" />}
                </button>
                <span className="text-xs font-medium text-center hidden sm:block">{step.name}</span>
              </div>
            ))}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              className="bg-emerald-600 h-2 rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: `${(currentStep / steps.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.section
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl shadow-xl p-8 lg:p-12"
          >
            {currentStep === 1 && <Step1 form={form} updateField={updateField} />}
            {currentStep === 2 && <Step2 form={form} updateField={updateField} />}
            {currentStep === 3 && <Step3 form={form} updateField={updateField} />}
            {currentStep === 4 && <Step4 form={form} updateField={updateField} />}
          </motion.section>
        </AnimatePresence>

        <div className="flex justify-between mt-8">
          <button
            type="button"
            onClick={prevStep}
            disabled={currentStep === 1}
            className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            Anterior
          </button>

          {currentStep < steps.length ? (
            <button
              type="button"
              onClick={nextStep}
              className="flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold transition-all shadow-lg"
            >
              Próximo
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onSubmit}
              className="flex items-center gap-2 px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold transition-all shadow-lg"
            >
              <Check className="w-5 h-5" />
              Enviar Solicitação
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

type StepProps = {
  form: FormData
  updateField: <K extends keyof FormData>(key: K, value: FormData[K]) => void
}

function Step1({ form, updateField }: StepProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Dados Pessoais</h2>
      <p className="text-gray-600 mb-8">Informações sobre o responsável pela solicitação</p>

      <div className="space-y-6">
        <div>
          <Label htmlFor="fullName">Nome Completo *</Label>
          <Input id="fullName" value={form.fullName} onChange={value => updateField('fullName', value)} placeholder="Sua resposta" />
        </div>

        <div>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <Label htmlFor="documentType">Tipo de documento *</Label>
              <select
                id="documentType"
                value={form.documentType}
                onChange={e => updateField('documentType', e.target.value as FormData['documentType'])}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
              >
                <option value="">Selecione</option>
                <option value="cpf">CPF</option>
                <option value="cnpj">CNPJ</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="cpf">{form.documentType === 'cnpj' ? 'CNPJ *' : 'CPF *'}</Label>
              <Input
                id="cpf"
                value={form.cpf}
                onChange={value => updateField('cpf', value)}
                placeholder={form.documentType === 'cnpj' ? '00.000.000/0000-00' : '000.000.000-00'}
              />
            </div>
          </div>
        </div>

        <div>
          <Label htmlFor="email">E-mail para login *</Label>
          <Input id="email" type="email" value={form.email} onChange={value => updateField('email', value)} placeholder="Seu e-mail" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="accountPassword">Crie sua senha de acesso *</Label>
            <Input
              id="accountPassword"
              type="password"
              value={form.accountPassword}
              onChange={value => updateField('accountPassword', value)}
              placeholder="Mínimo 6 caracteres"
            />
          </div>
          <div>
            <Label htmlFor="accountPasswordConfirm">Confirmar senha *</Label>
            <Input
              id="accountPasswordConfirm"
              type="password"
              value={form.accountPasswordConfirm}
              onChange={value => updateField('accountPasswordConfirm', value)}
              placeholder="Repita a senha"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="race">Como você se autodeclara em relação à sua raça/cor? *</Label>
          <RadioGroup
            name="race"
            selected={form.race}
            options={raceOptions}
            onChange={value => updateField('race', value)}
          />
        </div>

        <div>
          <Label htmlFor="gender">Como você se identifica? *</Label>
          <RadioGroup
            name="gender"
            selected={form.gender}
            options={genderOptions}
            onChange={value => updateField('gender', value)}
          />
        </div>

        <div>
          <Label htmlFor="phone">Número de Telefone (WhatsApp) *</Label>
          <Input id="phone" value={form.phone} onChange={value => updateField('phone', value)} placeholder="Sua resposta" />
        </div>
      </div>
    </div>
  )
}

function Step2({ form, updateField }: StepProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Instituição</h2>
      <p className="text-gray-600 mb-8">Dados da instituição solicitante</p>

      <div className="space-y-6">
        <div>
          <Label htmlFor="institutionType">Qual é o tipo de instituição solicitante? *</Label>
          <p className="text-sm text-gray-500 mb-3">Essa informação será utilizada para fins estatísticos e para aprimorar as ações do projeto Árvore Generosa.</p>
          <RadioGroup
            name="institutionType"
            selected={form.institutionType}
            options={institutionTypeOptions}
            onChange={value => updateField('institutionType', value)}
          />
        </div>

        <div>
          <Label htmlFor="institutionName">Nome da Instituição *</Label>
          <Input id="institutionName" value={form.institutionName} onChange={value => updateField('institutionName', value)} placeholder="Sua resposta" />
        </div>
      </div>
    </div>
  )
}

function Step3({ form, updateField }: StepProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Sobre a Ação</h2>
      <p className="text-gray-600 mb-8">Informações da ação onde as mudas serão usadas</p>

      <div className="space-y-6">
        <div>
          <Label htmlFor="actionPurpose">Para qual ação as mudas serão destinadas? *</Label>
          <Input
            id="actionPurpose"
            value={form.actionPurpose}
            onChange={value => updateField('actionPurpose', value)}
            placeholder="Sua resposta"
          />
        </div>

        <div>
          <Label htmlFor="actionDescription">Descreva com mais detalhes a ação onde as mudas serão utilizadas. *</Label>
          <TextArea
            id="actionDescription"
            value={form.actionDescription}
            onChange={value => updateField('actionDescription', value)}
            placeholder="Sua resposta"
            rows={5}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="estimatedDate">Data prevista para a ação *</Label>
            <Input id="estimatedDate" type="date" value={form.estimatedDate} onChange={value => updateField('estimatedDate', value)} />
          </div>

          <div>
            <Label htmlFor="seedlingsQuantity">Quantidade estimada de mudas solicitadas *</Label>
            <Input
              id="seedlingsQuantity"
              type="number"
              value={form.seedlingsQuantity}
              onChange={value => updateField('seedlingsQuantity', value)}
              placeholder="Sua resposta"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="plantingLocation">Endereço ou local previsto para o plantio (bairro, cidade) *</Label>
          <Input
            id="plantingLocation"
            value={form.plantingLocation}
            onChange={value => updateField('plantingLocation', value)}
            placeholder="Sua resposta"
          />
        </div>
      </div>
    </div>
  )
}

function Step4({ form, updateField }: StepProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Termo de Responsabilidade</h2>
      <p className="text-gray-600 mb-8">Confirmação final para envio da solicitação</p>

      <div className="space-y-6">
        <div>
          <Label htmlFor="acceptTerms">Você aceita assinar o Termo de Responsabilidade sobre o uso e cuidado com as mudas? *</Label>
          <label htmlFor="acceptTerms" className="flex items-center gap-3 text-sm text-gray-700 cursor-pointer">
            <input
              id="acceptTerms"
              type="radio"
              name="acceptTerms"
              checked={form.acceptTerms}
              onChange={() => updateField('acceptTerms', true)}
              className="w-4 h-4 text-emerald-600 border-gray-300 focus:ring-emerald-500"
            />
            <span>Sim - obrigatório para seguir com a solicitação</span>
          </label>
        </div>

        <div>
          <Label htmlFor="signerResponsibleData">Nome completo, CPF/CNPJ e e-mail da pessoa responsável pela assinatura do termo *</Label>
          <Input
            id="signerResponsibleData"
            value={form.signerResponsibleData}
            onChange={value => updateField('signerResponsibleData', value)}
            placeholder="Ex: Maria Silva, CPF/CNPJ, maria@email.com"
          />
        </div>
      </div>
    </div>
  )
}

type LabelProps = {
  children: React.ReactNode
  htmlFor: string
}

function Label({ children, htmlFor }: LabelProps) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-semibold text-gray-700 mb-2">
      {children}
    </label>
  )
}

type InputProps = {
  id: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  type?: string
}

function Input({ id, value, onChange, placeholder, type = 'text' }: InputProps) {
  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
      placeholder={placeholder}
    />
  )
}

type TextAreaProps = {
  id: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  rows?: number
}

function TextArea({ id, value, onChange, placeholder, rows = 4 }: TextAreaProps) {
  return (
    <textarea
      id={id}
      value={value}
      onChange={e => onChange(e.target.value)}
      rows={rows}
      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors resize-none"
      placeholder={placeholder}
    />
  )
}

type RadioOption = {
  value: string
  label: string
}

type RadioGroupProps = {
  name: string
  selected: string
  options: RadioOption[]
  onChange: (value: string) => void
}

function RadioGroup({ name, selected, options, onChange }: RadioGroupProps) {
  return (
    <div className="space-y-3">
      {options.map(option => (
        <label key={option.value} className="flex items-center gap-3 text-sm text-gray-700 cursor-pointer">
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={selected === option.value}
            onChange={() => onChange(option.value)}
            className="w-4 h-4 text-emerald-600 border-gray-300 focus:ring-emerald-500"
          />
          <span>{option.label}</span>
        </label>
      ))}
    </div>
  )
}
