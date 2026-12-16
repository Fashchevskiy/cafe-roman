import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { unitPrice, useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../data/menu.js'
import { site } from '../data/site'
import { formatPhone, isValidPhone } from '../lib/phone.js'
import { getPickupSlots } from '../lib/time.js'
import { useSeo } from '../hooks/useSeo.js'

const payments = [
  { id: 'cash', title: 'На місці', text: 'Карткою або готівкою під час отримання' },
  { id: 'online', title: 'Онлайн', text: 'Незабаром', disabled: true },
]

const inputClass = (bad) =>
  `w-full rounded-xl border bg-white/5 px-4 py-3.5 text-base text-cream outline-none transition-colors placeholder:text-cream/35 focus:border-caramel ${
    bad ? 'border-red-400/70' : 'border-white/10'
  }`

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/55">{label}</span>
      <div className="mt-2">{children}</div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 text-xs text-red-400"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </label>
  )
}

function Lines({ lines }) {
  return (
    <ul className="divide-y divide-white/10">
      {lines.map((l) => (
        <li key={l.key} className="flex justify-between gap-4 py-3 text-sm">
          <div className="min-w-0">
            <p className="font-semibold">
              {l.name} <span className="text-cream/50">× {l.qty}</span>
            </p>
            {l.options.length > 0 && (
              <p className="mt-0.5 text-xs text-cream/50">{l.options.map((o) => o.name).join(', ')}</p>
            )}
          </div>
          <p className="shrink-0 font-semibold">{formatPrice(unitPrice(l) * l.qty)}</p>
        </li>
      ))}
    </ul>
  )
}

function Success({ order }) {
  return (
    <section className="mx-auto flex min-h-[80svh] max-w-xl flex-col items-center justify-center px-6 pb-8 pt-36 text-center">
      <div className="relative grid h-32 w-32 place-items-center">
        <div className="absolute inset-0 rounded-full bg-caramel/20 blur-2xl" />
        <svg viewBox="0 0 120 120" className="relative h-28 w-28">
          <motion.circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="#f0974a"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />
          <motion.path
            d="M38 62l15 15 30-34"
            fill="none"
            stroke="#f0974a"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.7, ease: 'easeOut' }}
          />
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="w-full"
      >
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.35em] text-caramel">
          Замовлення № {order.number}
        </p>
        <h1 className="mt-4 font-display text-4xl font-medium uppercase leading-tight tracking-wide sm:text-5xl">
          Дякуємо, {order.name}!
        </h1>
        <p className="mt-4 text-cream/70">{order.pickupLabel}</p>
        <p className="mt-1 text-sm text-cream/50">Ми зателефонуємо за номером {order.phone}, якщо виникнуть питання.</p>

        <div className="glass mt-10 rounded-2xl p-6 text-left">
          <Lines lines={order.lines} />
          <div className="mt-2 flex items-baseline justify-between border-t border-white/10 pt-4">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-cream/55">Разом</span>
            <span className="font-display text-2xl font-semibold text-caramel">{formatPrice(order.total)}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/" className="btn-ghost">На головну</Link>
          <Link to="/menu" className="btn-primary">Ще замовити</Link>
        </div>
      </motion.div>
    </section>
  )
}

export default function Checkout() {
      useSeo({
    title: 'Оформлення замовлення',
    description: 'Оформлення замовлення в кафе «Роман».',
    path: '/checkout',
    noindex: true,
  })
  const { lines, total, clear } = useCart()
  const pickup = useMemo(() => getPickupSlots(), [])
  const [form, setForm] = useState({
    name: '',
    phone: '',
    time: pickup.openNow ? 'asap' : pickup.slots[0],
    payment: 'cash',
    comment: '',
  })
  const [touched, setTouched] = useState({})
  const [sending, setSending] = useState(false)
  const [order, setOrder] = useState(null)

  const errors = {}
  if (form.name.trim().length < 2) errors.name = 'Вкажіть ім’я'
  if (!isValidPhone(form.phone)) errors.phone = 'Введіть номер у форматі +380 XX XXX XX XX'
  const shown = (key) => (touched[key] ? errors[key] : undefined)

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const blur = (key) => () => setTouched((t) => ({ ...t, [key]: true }))

  const dayLabel = pickup.day === 'today' ? 'Сьогодні' : 'Завтра'

  const onSubmit = async (e) => {
    e.preventDefault()
    setTouched({ name: true, phone: true })
    if (Object.keys(errors).length || !lines.length || sending) return

    setSending(true)

    const payload = {
      items: lines.map((l) => ({ id: l.id, options: l.options.map((o) => o.id), qty: l.qty })),
      customer: { name: form.name.trim(), phone: '+' + form.phone.replace(/\D/g, '') },
      pickup: form.time === 'asap' ? 'asap' : `${pickup.day}:${form.time}`,
      payment: form.payment,
      comment: form.comment.trim(),
    }

    await new Promise((r) => setTimeout(r, 900))

    setOrder({
      number: String(Math.floor(1000 + Math.random() * 9000)),
      name: payload.customer.name,
      phone: form.phone,
      pickupLabel: form.time === 'asap' ? 'Приготуємо якнайшвидше, приблизно за 15 хвилин.' : `${dayLabel} о ${form.time}.`,
      lines,
      total,
      payload,
    })
    clear()
    setSending(false)
  }

  if (order) return <Success order={order} />

  if (!lines.length) {
    return (
      <section className="mx-auto flex min-h-[80svh] max-w-xl flex-col items-center justify-center gap-5 px-6 pb-8 pt-36 text-center">
        <p className="font-display text-4xl font-medium uppercase tracking-wide">Кошик порожній</p>
        <p className="text-cream/60">Додайте каву чи десерт з меню, щоб оформити замовлення.</p>
        <Link to="/menu" className="btn-primary mt-2">До меню</Link>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-7xl px-6 pb-8 pt-36">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex items-center gap-4 text-sm font-semibold uppercase tracking-[0.35em] text-caramel"
      >
        <span className="h-px w-12 bg-caramel" />
        Самовивіз
      </motion.p>

      <h1 className="mt-6 font-display text-[clamp(2.6rem,6.5vw,5.5rem)] font-medium uppercase leading-[1.02] tracking-wide">
        {['Ваше', 'замовлення'].map((w, i) => (
          <span key={w} className="mr-[0.25em] inline-block overflow-hidden pb-2 align-bottom">
            <motion.span
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className={`inline-block ${i === 1 ? 'italic text-caramel' : ''}`}
            >
              {w}
            </motion.span>
          </span>
        ))}
      </h1>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
        <form onSubmit={onSubmit} noValidate className="space-y-7">
          <div className="grid gap-7 sm:grid-cols-2">
            <Field label="Ім’я" error={shown('name')}>
              <input
                type="text"
                value={form.name}
                onChange={set('name')}
                onBlur={blur('name')}
                autoComplete="name"
                placeholder="Як до вас звертатись"
                className={inputClass(shown('name'))}
              />
            </Field>

            <Field label="Телефон" error={shown('phone')}>
              <input
                type="tel"
                inputMode="tel"
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: formatPhone(e.target.value) }))}
                onBlur={blur('phone')}
                autoComplete="tel"
                placeholder="+380 50 123 45 67"
                className={inputClass(shown('phone'))}
              />
            </Field>
          </div>

          <div>
            <Field label="Час отримання">
              <div className="relative">
                <select
                  value={form.time}
                  onChange={set('time')}
                  className={`${inputClass(false)} appearance-none pr-12`}
                >
                  {pickup.openNow && <option value="asap" className="bg-roast">Якнайшвидше (близько 15 хв)</option>}
                  {pickup.slots.map((s) => (
                    <option key={s} value={s} className="bg-roast">
                      {dayLabel}, {s}
                    </option>
                  ))}
                </select>
                <svg viewBox="0 0 24 24" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-cream/60" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
            </Field>
            {pickup.day === 'tomorrow' && (
              <p className="mt-2 text-xs text-cream/50">Сьогодні ми вже зачинені, тож замовлення буде на завтра.</p>
            )}
            {pickup.day === 'today' && !pickup.openNow && (
              <p className="mt-2 text-xs text-cream/50">Ми відчиняємось о {site.hours.open}:00, замовлення буде готове до обраного часу.</p>
            )}
          </div>

          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/55">Оплата</legend>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              {payments.map((p) => {
                const checked = form.payment === p.id
                return (
                  <label
                    key={p.id}
                    className={`flex items-start gap-3 rounded-xl border p-4 transition-colors focus-within:border-caramel ${
                      p.disabled
                        ? 'cursor-not-allowed border-white/10 opacity-45'
                        : checked
                          ? 'cursor-pointer border-caramel bg-caramel/10'
                          : 'cursor-pointer border-white/10 hover:border-white/30'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={p.id}
                      checked={checked}
                      disabled={p.disabled}
                      onChange={set('payment')}
                      className="sr-only"
                    />
                    <span
                      className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border ${
                        checked ? 'border-caramel' : 'border-white/30'
                      }`}
                    >
                      {checked && <span className="h-2.5 w-2.5 rounded-full bg-caramel" />}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold">{p.title}</span>
                      <span className="block text-xs text-cream/50">{p.text}</span>
                    </span>
                  </label>
                )
              })}
            </div>
          </fieldset>

          <Field label="Коментар (необов’язково)">
            <textarea
              value={form.comment}
              onChange={set('comment')}
              maxLength={200}
              rows={3}
              className={`${inputClass(false)} resize-none`}
            />
            <p className="mt-1 text-right text-xs text-cream/35">{form.comment.length}/200</p>
          </Field>

          <button type="submit" disabled={sending} className="btn-primary w-full py-5 text-sm disabled:opacity-60">
            {sending ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" />
                Відправляємо
              </>
            ) : (
              <>Підтвердити · {formatPrice(total)}</>
            )}
          </button>
                    {site.demo && (
            <p className="text-center text-xs text-cream/40">
              Демо-версія: замовлення нікуди не надсилається.
            </p>
          )}
        </form>

        <aside className="glass rounded-3xl p-6 sm:p-8 lg:sticky lg:top-28">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-medium uppercase tracking-wide">Ваш кошик</h2>
            <Link to="/menu" className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/50 transition-colors hover:text-caramel">
              Змінити
            </Link>
          </div>
          <div className="mt-4">
            <Lines lines={lines} />
          </div>
          <div className="mt-2 flex items-baseline justify-between border-t border-white/10 pt-5">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-cream/55">Разом</span>
            <span className="font-display text-3xl font-semibold text-caramel">{formatPrice(total)}</span>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-cream/45">
            {site.address}. Працюємо щодня з {site.hours.open}:00 до {site.hours.close}:00.
          </p>
        </aside>
      </div>
    </section>
  )
}