import { useMemo, useState, type ChangeEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { AmortizationSystem, FinancingInput } from '../utils/financing'
import { simulate, suggestedIncome, validateFinancingInput } from '../utils/financing'
import { formatBRL, formatPercent } from '../utils/format'

function AmortizationTable({ system, rows }: { system: AmortizationSystem; rows: ReturnType<typeof simulate>['schedule'] }) {
  return (
    <div className="table-wrap table-wrap--scroll">
      <table className="amort-table">
        <caption>Tabela de amortização — {system === 'SAC' ? 'SAC' : 'Tabela Price'}</caption>
        <thead>
          <tr>
            <th scope="col">Mês</th>
            <th scope="col">Parcela</th>
            <th scope="col">Juros</th>
            <th scope="col">Amortização</th>
            <th scope="col">Saldo devedor</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.number}>
              <th scope="row">{r.number}</th>
              <td>{formatBRL(r.payment, true)}</td>
              <td>{formatBRL(r.interest, true)}</td>
              <td>{formatBRL(r.amortization, true)}</td>
              <td>{formatBRL(r.balance, true)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function FinancingPage() {
  const [params] = useSearchParams()
  const initialValue = Number(params.get('valor'))
  const propertyValue0 = Number.isFinite(initialValue) && initialValue > 0 ? initialValue : 800000

  const [propertyValue, setPropertyValue] = useState(propertyValue0)
  const [downPayment, setDownPayment] = useState(Math.round(propertyValue0 * 0.2))
  const [years, setYears] = useState(30)
  const [annualRate, setAnnualRate] = useState(10.5)
  const [tableSystem, setTableSystem] = useState<AmortizationSystem>('SAC')

  const input: FinancingInput = { propertyValue, downPayment, months: years * 12, annualRate }
  const errors = validateFinancingInput(input)
  const downPct = propertyValue > 0 ? (downPayment / propertyValue) * 100 : 0

  const results = useMemo(() => {
    if (errors.length) return null
    return { sac: simulate('SAC', input), price: simulate('PRICE', input) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [propertyValue, downPayment, years, annualRate])

  const numberField = (setter: (n: number) => void) => (e: ChangeEvent<HTMLInputElement>) => {
    const n = Number(e.target.value)
    setter(Number.isFinite(n) ? n : 0)
  }

  return (
    <div className="container financing">
      <div className="page-head">
        <div>
          <h1>Simulador de financiamento imobiliário</h1>
          <p>Compare as tabelas SAC e Price e veja a evolução do saldo devedor mês a mês.</p>
        </div>
      </div>

      <div className="financing__layout">
        <form className="panel" aria-label="Dados do financiamento" onSubmit={(e) => e.preventDefault()}>
          <div className="field">
            <label htmlFor="s-valor">Valor do imóvel (R$)</label>
            <input id="s-valor" type="number" min={0} step={10000} value={propertyValue} onChange={numberField(setPropertyValue)} />
          </div>
          <div className="field">
            <label htmlFor="s-entrada">Entrada (R$)</label>
            <input
              id="s-entrada"
              type="number"
              min={0}
              step={5000}
              value={downPayment}
              onChange={numberField(setDownPayment)}
              aria-describedby="s-entrada-pct"
            />
            <small id="s-entrada-pct">{formatPercent(downPct, 1)} do valor do imóvel</small>
          </div>
          <div className="field">
            <label htmlFor="s-prazo">Prazo: {years} anos ({years * 12} meses)</label>
            <input id="s-prazo" type="range" min={1} max={35} value={years} onChange={numberField(setYears)} />
          </div>
          <div className="field">
            <label htmlFor="s-taxa">Taxa de juros anual (%)</label>
            <input id="s-taxa" type="number" min={0} max={50} step={0.1} value={annualRate} onChange={numberField(setAnnualRate)} />
          </div>
          {errors.length > 0 && (
            <ul className="field__error" role="alert">
              {errors.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          )}
          <p className="hint">Simulação ilustrativa, sem seguros e taxas administrativas.</p>
        </form>

        {results && (
          <div className="financing__results">
            <div className="compare-systems">
              {([results.sac, results.price] as const).map((r) => (
                <section key={r.system} className={`system-card system-card--${r.system.toLowerCase()}`} aria-labelledby={`sys-${r.system}`}>
                  <h2 id={`sys-${r.system}`}>{r.system === 'SAC' ? 'SAC' : 'Tabela Price'}</h2>
                  <p className="system-card__desc">
                    {r.system === 'SAC' ? 'Parcelas decrescentes, amortização constante.' : 'Parcelas fixas durante todo o contrato.'}
                  </p>
                  <dl>
                    <div>
                      <dt>Valor financiado</dt>
                      <dd>{formatBRL(r.principal, true)}</dd>
                    </div>
                    <div>
                      <dt>Primeira parcela</dt>
                      <dd className="big">{formatBRL(r.firstPayment, true)}</dd>
                    </div>
                    <div>
                      <dt>Última parcela</dt>
                      <dd>{formatBRL(r.lastPayment, true)}</dd>
                    </div>
                    <div>
                      <dt>Total pago</dt>
                      <dd>{formatBRL(r.totalPaid, true)}</dd>
                    </div>
                    <div>
                      <dt>Total de juros</dt>
                      <dd>{formatBRL(r.totalInterest, true)}</dd>
                    </div>
                    <div>
                      <dt>Renda mínima sugerida</dt>
                      <dd>{formatBRL(suggestedIncome(r.firstPayment), true)}</dd>
                    </div>
                  </dl>
                </section>
              ))}
            </div>
            <p className="hint">
              Taxa mensal equivalente: {formatPercent(results.sac.monthlyRate * 100, 4)}. Diferença de juros (Price − SAC):{' '}
              <strong>{formatBRL(results.price.totalInterest - results.sac.totalInterest, true)}</strong>.
            </p>

            <div className="segmented" role="group" aria-label="Tabela exibida">
              {(['SAC', 'PRICE'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`segmented__item${tableSystem === s ? ' is-active' : ''}`}
                  aria-pressed={tableSystem === s}
                  onClick={() => setTableSystem(s)}
                >
                  {s === 'SAC' ? 'SAC' : 'Price'}
                </button>
              ))}
            </div>
            <AmortizationTable system={tableSystem} rows={tableSystem === 'SAC' ? results.sac.schedule : results.price.schedule} />
          </div>
        )}
      </div>
    </div>
  )
}
