import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { ContactForm } from './ContactForm'

describe('ContactForm', () => {
  it('exibe erros de validação ao enviar vazio', async () => {
    const user = userEvent.setup()
    render(<ContactForm propertyTitle="Apartamento teste" />)
    await user.clear(screen.getByLabelText('Mensagem'))
    await user.click(screen.getByRole('button', { name: /enviar mensagem/i }))
    expect(await screen.findByText('Informe seu nome.')).toBeInTheDocument()
    expect(screen.getByText('Informe seu e-mail.')).toBeInTheDocument()
    expect(screen.getByText('Informe seu telefone.')).toBeInTheDocument()
    expect(screen.getByText('Escreva uma mensagem.')).toBeInTheDocument()
    expect(screen.getByText('É necessário autorizar o contato.')).toBeInTheDocument()
  })

  it('valida formato de e-mail e telefone', async () => {
    const user = userEvent.setup()
    render(<ContactForm propertyTitle="Apartamento teste" />)
    await user.type(screen.getByLabelText('Nome completo'), 'Gustavo')
    await user.type(screen.getByLabelText('E-mail'), 'email-invalido')
    await user.type(screen.getByLabelText('Telefone'), '123')
    await user.click(screen.getByRole('button', { name: /enviar mensagem/i }))
    expect(await screen.findByText('Informe um e-mail válido.')).toBeInTheDocument()
    expect(screen.getByText(/telefone com DDD/)).toBeInTheDocument()
  })

  it('envia com dados válidos e mostra confirmação', async () => {
    const user = userEvent.setup()
    render(<ContactForm propertyTitle="Apartamento teste" />)
    expect(screen.getByLabelText('Mensagem')).toHaveValue(
      'Olá, tenho interesse no imóvel "Apartamento teste". Gostaria de mais informações.',
    )
    await user.type(screen.getByLabelText('Nome completo'), 'Gustavo Godoy')
    await user.type(screen.getByLabelText('E-mail'), 'gustavo@example.com')
    await user.type(screen.getByLabelText('Telefone'), '(11) 91234-5678')
    await user.click(screen.getByLabelText(/autorizo o contato/i))
    await user.click(screen.getByRole('button', { name: /enviar mensagem/i }))
    expect(await screen.findByText(/mensagem enviada/i)).toBeInTheDocument()
  })
})
