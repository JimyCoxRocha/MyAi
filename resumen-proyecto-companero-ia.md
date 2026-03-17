# Resumen del proyecto: IA compañero por WhatsApp

Documento generado a partir de la conversación de planificación. Incluye idea, modelo de negocio, aspectos técnicos, MVP y presupuesto.

---

## 1. Idea del producto

- **Concepto:** Una IA que actúe como compañero para las personas, con comunicación por **WhatsApp** y un **sitio web tipo landing** para configuración básica.
- **Configuración en landing:** El usuario elige el tipo de acompañante: training, coaching, mentoring, amigo, etc.
- **Fuerza diferencial:** Comunicación natural, como una persona más, usando un modelo de OpenAI.
- **Oportunidad:** En español/LATAM hay espacio; diferenciarse con tono humano, memoria y utilidad diaria (seguimiento, accountability).

---

## 2. Enfoque artesanal (WhatsApp no oficial)

- No se usará integración nativa de WhatsApp; se asume el riesgo de baneo para salir rápido.
- **Riesgo principal:** El número que se automatiza (el tuyo). Los números de los usuarios que solo chatean contigo normalmente **no** son sancionados.
- **Recomendaciones para reducir baneo:**
  - Número dedicado, nunca el personal.
  - Evitar mensajes masivos o repetitivos.
  - Empezar con pocos usuarios beta (20–50).
  - Ritmo de respuesta natural, palabra tipo STOP, tener canal de respaldo (Telegram o web).

---

## 3. Modelo de precios (freemium)

### Capa gratuita
- **Precio:** $0
- **Incluye:** 20–30 mensajes/día, 1 tipo de acompañante, memoria corta (7 días).
- **Objetivo:** Probar valor real sin romper costos.

### Capa Pro (principal)
- **Precio sugerido:** USD 9.99/mes (o equivalente local).
- **Incluye:** 150–300 mensajes/día, 3–4 estilos (coach/mentor/amigo), mejor memoria, seguimiento diario, prioridad.
- **Objetivo:** Donde debe estar la mayoría de pagos.

### Capa Plus
- **Precio sugerido:** USD 19.99/mes
- **Incluye:** Mensajes “ilimitados” con fair-use, memoria avanzada, más contexto histórico.

### Regla importante
- No vender “ilimitado real”; usar “ilimitado con uso razonable” y límites internos si hace falta.

### Gatillos de upgrade
- Desbloquear más mensajes ese día.
- Cambiar/combinar rol de acompañante.
- Memoria de largo plazo.
- Seguimiento personalizado diario.

### Precios iniciales sugeridos
- Gratis / Pro: $8.99 / Plus: $17.99
- Anual Pro: 2 meses gratis (paga 10, recibe 12).

---

## 4. Arquitectura técnica (artesanal pero sólida)

### Componentes
- **api-server:** Recibe eventos, autentica usuario, llama al motor de IA.
- **wa-connector:** Módulo que lee/envía mensajes de WhatsApp (reemplazable después).
- **ai-service:** Construye prompt + memoria + llamada a OpenAI.
- **DB:** Usuarios, mensajes, preferencias, estado de sesión.
- **Queue (opcional):** Para picos de mensajes y estabilidad.

### Stack recomendado
- **Backend:** Node.js + TypeScript, Fastify.
- **Base de datos:** PostgreSQL (p. ej. Supabase).
- **Cola:** Redis + BullMQ (opcional pero recomendado).
- **IA:** OpenAI API.
- **Conector WhatsApp:** whatsapp-web.js o Baileys.

### Diseño clave: interfaz de proveedor
Abstraer el envío/recepción en una interfaz (p. ej. `MessagingProvider`) para poder cambiar después a API oficial de Meta sin rehacer todo.

### Modelo de datos mínimo
- `users` (id, phone, name, role, timezone, plan, created_at)
- `conversations` (id, user_id, status, last_message_at)
- `messages` (id, conversation_id, direction, content, tokens, created_at)
- `memory` (user_id, summary, goals, style, updated_at)

### Memoria sin romper costos
- Guardar últimos 10–20 mensajes.
- Cada N mensajes generar un resumen corto (100–200 palabras).
- En cada prompt: rol del acompañante + resumen + últimos mensajes.

### Serverless vs híbrido
- **Serverless (Vercel, etc.):** Bueno para landing, APIs ligeras, onboarding. Ahorra al inicio.
- **Conector WhatsApp:** Requiere proceso persistente/sesión viva → **no serverless** para esa parte.
- **Recomendación:** Arquitectura híbrida: front + APIs en Vercel; conector WhatsApp + worker en VPS barato (5–10 USD/mes).

---

## 5. Modelo de IA recomendado (barato)

- **Base:** Un modelo **mini** de OpenAI (p. ej. **gpt-4o-mini** o el equivalente vigente).
- **Estrategia:** 80–90% del tráfico en mini; 10–20% en un modelo superior solo cuando el mensaje sea más complejo/emocional.
- **Opcional:** Un modelo “nano” para clasificación/ruteo; mini para la respuesta al usuario.
- **Regla:** No usar el modelo “pro” para todo en MVP; controlar tokens con respuestas acotadas y memoria resumida.

---

## 6. MVP mínimo viable y planificación

### Alcance MVP (versión 1)
- Canal único: WhatsApp artesanal (un número dedicado).
- Landing: propuesta de valor + formulario (nombre, teléfono, tipo de acompañante, objetivo).
- 4 personalidades: coach, mentor, training, amigo.
- Memoria básica: resumen del usuario + últimos 10–20 mensajes.
- Backend: recibe mensaje → OpenAI → responde → guarda historial.
- Panel interno mínimo: usuarios, conversaciones, errores.
- Pagos opcionales en v1 (lanzar gratis/beta y cobrar en v1.1).

### Tiempo estimado
- **Rápido (solo tú, enfocado):** 10–14 días hasta producción beta.
- **Conservador:** 3–4 semanas con más estabilidad y monitoreo.

### Plan 14 días (resumido)
- **Semana 1:** Alcance + prompts por rol + DB → conector WhatsApp → OpenAI + plantillas → memoria + guardado → landing + alta usuario → pruebas end-to-end.
- **Semana 2:** Errores, reintentos, idempotencia → logs y métricas → límites de uso gratis → despliegue → beta cerrada (10–30 usuarios) → ajustes de prompt → apertura limitada.

### Criterio “listo para producción beta”
- Mensajes entran/salen con >95% éxito.
- Respuesta promedio <8 s.
- Historial y memoria estables.
- Alertas cuando cae el servicio.
- Posibilidad de bloquear usuarios manualmente.

---

## 7. Competencia y oportunidad

- **Existen:** Replika, Character.AI, Nomi, Kindroid, Pi, Wysa, Woebot; bots por WhatsApp más orientados a soporte/ventas.
- **Oportunidad:** Ejecutar mejor en un nicho: español LATAM, WhatsApp-first, rol configurable, seguimiento diario útil.
- **Riesgo principal:** Retención y producto, no solo la técnica.

---

## 8. Presupuesto (ejemplo con ~1k para arriesgar)

### Reparto sugerido
- Infra + DB + backend + monitoreo: 150–300 USD
- OpenAI (pruebas + primeros usuarios): 250–450 USD
- Dominio, landing, herramientas: 50–100 USD
- Ads: 100 USD (según lo definido)
- Dominio: 19 USD
- Front en Vercel: 0–20 USD al inicio
- Reserva/contingencia: el resto

### Costos mensuales aproximados (técnico)
- VPS/worker WhatsApp: ~10 USD
- DB + servicios: 0–25 USD
- IA: 80–250 USD (según uso)
- **Total técnico:** ~90–285 USD/mes + ads

### Meta de validación (30–45 días)
- 50–150 usuarios activos beta.
- Retención semanal visible.
- 5–15 usuarios pagos iniciales.
- Costo por usuario controlado.

---

## 9. Riesgos y mitigación

| Riesgo              | Mitigación                                              |
|---------------------|---------------------------------------------------------|
| Baneo del número     | Número dedicado + canal backup (Telegram/web)          |
| Cambios en WhatsApp  | Abstraer proveedor de mensajería                       |
| Comportamiento bot   | Evitar ráfagas y spam, ritmo humano                    |
| Costo IA             | Límites diarios, resumen de contexto, modelo mini     |
| Pérdida de sesión WA | Persistir credenciales y tener watchdog/reconexión    |

---

*Documento generado a partir de la conversación de planificación del proyecto.*
