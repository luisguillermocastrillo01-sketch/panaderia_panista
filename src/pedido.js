import { negocio } from './datos.js'
export const precio = n => new Intl.NumberFormat('es-CO',{style:'currency',currency:negocio.moneda,maximumFractionDigits:0}).format(n)
export function mensajePedido(items, datos) {
  const subtotal = items.reduce((s,p)=>s+p.precio*p.cantidad,0)
  const domicilio = datos.entrega==='Domicilio' ? negocio.domicilio : 0
  const total = subtotal+(domicilio??0)
  return [
    '*NUEVO PEDIDO | '+negocio.nombre+'*','',
    '*Productos:*',...items.map(p=>`• ${p.cantidad} x ${p.nombre} — ${precio(p.precio*p.cantidad)}`),'',
    '*Subtotal:* '+precio(subtotal),
    ...(datos.entrega==='Domicilio'?['*Domicilio:* '+(domicilio===null?'Por confirmar':precio(domicilio))]:[]),
    '*Total'+(domicilio===null?' productos':'')+':* '+precio(total),'',
    '*Cliente:* '+datos.nombre.trim(), '*Teléfono:* '+datos.telefono.trim(),
    '*Modalidad:* '+datos.entrega,
    ...(datos.entrega==='Domicilio'?['*Dirección:* '+datos.direccion.trim(),' *Barrio:* '+datos.barrio.trim()].map(s=>s.trim()):[]),
    '*Fecha / hora preferida:* '+(datos.horario.trim()||'Por acordar'),
    '*Observaciones:* '+(datos.notas.trim()||'Ninguna'),'',
    '¿Me confirman la disponibilidad, el total y los datos de entrega? ¡Gracias!'
  ].join('\n')
}
