// Aviso por mail de cada pedido que entra por el configurador público
// (/presupuesto o /p/:slug). El pedido ya quedó guardado y se ve en el panel:
// si el mail no está configurado o falla, solo se registra en el log.
import { mailConfigurado, enviarMail } from './mail.js'
import { fmtMoney } from './formato.js'

const MAIL_CONSULTAS = 'gonzalodidioleal@gmail.com'

// Es un formulario público: una sola línea y con largo acotado.
const limpiar = (v, max = 200) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max)

export async function avisarPedido({ nombre, email, telefono, origen, modulos, total, moneda, mensaje }) {
  if (!mailConfigurado()) {
    console.warn('[avisos] pedido guardado sin aviso: falta configurar SMTP')
    return
  }
  const mon = moneda === 'ARS' ? 'ARS' : 'USD'
  const lineas = [
    'Entró un pedido de propuesta desde la web.',
    '',
    `Nombre: ${limpiar(nombre) || 'sin completar'}`,
    `Teléfono: ${limpiar(telefono) || 'sin completar'}`,
    `Email: ${limpiar(email) || 'sin completar'}`,
  ]
  if (origen) lineas.push(`Origen: ${limpiar(origen)}`)
  if (mensaje) lineas.push(`Mensaje: ${limpiar(mensaje, 2000)}`)
  lineas.push('', 'Módulos elegidos:')
  for (const m of modulos.slice(0, 100)) lineas.push(`- ${limpiar(m?.name)}: ${fmtMoney(m?.price, mon)}`)
  lineas.push('', `Total: ${fmtMoney(total, mon)}`)

  try {
    await enviarMail({
      to: MAIL_CONSULTAS,
      subject: `Nuevo pedido desde la web${nombre ? ` · ${limpiar(nombre, 80)}` : ''}`,
      text: lineas.join('\n'),
    })
  } catch (e) {
    console.error('[avisos] no se pudo mandar el aviso del pedido:', e.message)
  }
}
