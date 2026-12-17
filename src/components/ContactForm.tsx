import { useState } from 'react'
import { useForm } from 'react-hook-form'

interface ContactValues {
  name: string
  email: string
  phone: string
  message: string
  consent: boolean
}

const PHONE_RE = /^\(?\d{2}\)?\s?9?\d{4}-?\d{4}$/

export function ContactForm({ propertyTitle }: { propertyTitle: string }) {
  const [sent, setSent] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    mode: 'onBlur',
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      message: `Olá, tenho interesse no imóvel "${propertyTitle}". Gostaria de mais informações.`,
      consent: false,
    },
  })

  const onSubmit = async () => {
    // Envio simulado: não há backend nem dados enviados para fora.
    await new Promise((resolve) => setTimeout(resolve, 500))
    setSent(true)
    reset()
  }

  if (sent) {
    return (
      <div className="contact-success" role="status">
        <p>
          <strong>Mensagem enviada!</strong> Um corretor entrará em contato em breve.
        </p>
        <button type="button" className="btn btn--ghost" onClick={() => setSent(false)}>
          Enviar outra mensagem
        </button>
      </div>
    )
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate aria-labelledby="contato-titulo">
      <h2 id="contato-titulo">Fale com o anunciante</h2>

      <div className="field">
        <label htmlFor="c-nome">Nome completo</label>
        <input
          id="c-nome"
          autoComplete="name"
          aria-invalid={errors.name ? 'true' : 'false'}
          aria-describedby={errors.name ? 'c-nome-erro' : undefined}
          {...register('name', {
            required: 'Informe seu nome.',
            minLength: { value: 3, message: 'O nome deve ter pelo menos 3 caracteres.' },
          })}
        />
        {errors.name && (
          <p className="field__error" id="c-nome-erro" role="alert">
            {errors.name.message}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="c-email">E-mail</label>
        <input
          id="c-email"
          type="email"
          autoComplete="email"
          aria-invalid={errors.email ? 'true' : 'false'}
          aria-describedby={errors.email ? 'c-email-erro' : undefined}
          {...register('email', {
            required: 'Informe seu e-mail.',
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Informe um e-mail válido.' },
          })}
        />
        {errors.email && (
          <p className="field__error" id="c-email-erro" role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="c-telefone">Telefone</label>
        <input
          id="c-telefone"
          type="tel"
          autoComplete="tel"
          placeholder="(11) 91234-5678"
          aria-invalid={errors.phone ? 'true' : 'false'}
          aria-describedby={errors.phone ? 'c-telefone-erro' : undefined}
          {...register('phone', {
            required: 'Informe seu telefone.',
            pattern: { value: PHONE_RE, message: 'Informe um telefone com DDD, ex.: (11) 91234-5678.' },
          })}
        />
        {errors.phone && (
          <p className="field__error" id="c-telefone-erro" role="alert">
            {errors.phone.message}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="c-mensagem">Mensagem</label>
        <textarea
          id="c-mensagem"
          rows={4}
          aria-invalid={errors.message ? 'true' : 'false'}
          aria-describedby={errors.message ? 'c-mensagem-erro' : undefined}
          {...register('message', {
            required: 'Escreva uma mensagem.',
            minLength: { value: 10, message: 'A mensagem deve ter pelo menos 10 caracteres.' },
          })}
        />
        {errors.message && (
          <p className="field__error" id="c-mensagem-erro" role="alert">
            {errors.message.message}
          </p>
        )}
      </div>

      <div className="field field--check">
        <label>
          <input
            type="checkbox"
            aria-invalid={errors.consent ? 'true' : 'false'}
            aria-describedby={errors.consent ? 'c-consent-erro' : undefined}
            {...register('consent', { required: 'É necessário autorizar o contato.' })}
          />
          Autorizo o contato por e-mail ou telefone.
        </label>
        {errors.consent && (
          <p className="field__error" id="c-consent-erro" role="alert">
            {errors.consent.message}
          </p>
        )}
      </div>

      <button type="submit" className="btn btn--primary btn--block" disabled={isSubmitting}>
        {isSubmitting ? 'Enviando…' : 'Enviar mensagem'}
      </button>
    </form>
  )
}
