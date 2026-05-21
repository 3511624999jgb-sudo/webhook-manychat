# 🚀 Webhook ManyChat para TikTok + Hotmart + Beacons

Sistema de automatización de ventas que conecta ManyChat con TikTok, Hotmart y Beacons para clasificar leads y enviar respuestas automáticas inteligentes.

## 📋 Requisitos Previos

Antes de activar el webhook, asegúrate de tener:

1. **Link de Beacons limpio**: `https://beacons.ai/spinpacte6`
   - Todos los botones conectados a Hotmart
   - Página de presentación actualizada

2. **Link de Checkout directo de Hotmart**
   - NO la página de ventas
   - El link que va DIRECTAMENTE al pago
   - Formato: `https://pay.hotmart.com/[ID_PRODUCTO]`

3. **ManyChat conectado a TikTok**
   - Acceso al panel de ManyChat
   - Cuenta de TikTok autorizada
   - Webhook configurado en ManyChat

## 🔧 Configuración Local

### 1. Clonar el repositorio
```bash
git clone https://github.com/3511624999jgb-sudo/webhook-manychat.git
cd webhook-manychat
```

### 2. Instalar dependencias
```bash
pip install -r requirements.txt
```

### 3. Configurar variables de entorno
```bash
cp .env.example .env
```

Edita `.env` e inserta:
- Tu link de Beacons
- Tu link de checkout de Hotmart

### 4. Ejecutar localmente
```bash
python app.py
```

El webhook estará disponible en `http://localhost:5000`

## 📡 Endpoints

### GET `/` (Health Check)
Verifica que el webhook esté activo.

**Respuesta:**
```
Webhook activo y funcionando. Listo para ManyChat.
```

### POST `/webhook`
Recibe mensajes de ManyChat, clasifica el lead y retorna una respuesta automática.

**Entrada:**
```json
{
  "mensaje": "quiero comprar",
  "last_text_input": "quiero comprar"
}
```

**Salida:**
```json
{
  "version": "v2",
  "content": {
    "messages": [
      {
        "type": "text",
        "text": "¡Excelente decisión! Aquí tienes el acceso directo al pago para que empieces ya: [LINK_HOTMART]"
      }
    ]
  },
  "estado_interno": "CALIENTE"
}
```

## 🎯 Clasificación de Leads

El webhook clasifica automáticamente los mensajes en 3 categorías:

### 🔥 CALIENTE
**Palabras clave:** comprar, precio, cuánto, quiero, link, pago, checkout, costo, valor

**Respuesta:** Envía directamente el link de checkout de Hotmart

### 🌡️ TIBIO
**Palabras clave:** info, información, cómo funciona, detalles, interesado, más info, explicame

**Respuesta:** Envía el link de Beacons con opciones y detalles

### ❄️ FRIO
**Otras palabras o mensajes genéricos**

**Respuesta:** Pregunta qué necesita específicamente para ayudar mejor

## 🌐 Despliegue en Producción

### Opción 1: Heroku (Recomendado)
```bash
heroku create tu-app-name
git push heroku main
```

### Opción 2: Railway
```bash
railway init
railway up
```

### Opción 3: Render
1. Conecta tu repositorio de GitHub
2. Crea un nuevo Web Service
3. Configura las variables de entorno
4. Deploy automático

## 🔗 Conectar con ManyChat

1. **Obtén la URL pública del webhook:**
   - En producción: `https://tu-dominio.com/webhook`
   - En desarrollo: Usa `ngrok` o similar

2. **En ManyChat:**
   - Ve a Settings → Integrations → Webhooks
   - Añade el endpoint: `https://tu-dominio.com/webhook`
   - Método: POST
   - Tipo de contenido: JSON

3. **En tu flujo de TikTok:**
   - Crea una acción "Call Webhook"
   - Pega la URL del webhook
   - Mapea el mensaje del usuario al campo `mensaje`
   - Usa la respuesta en un mensaje automático

## 📊 Flujo Completo

```
Usuario en TikTok
    ↓
Envía mensaje a ManyChat
    ↓
ManyChat llama al webhook
    ↓
Webhook clasifica el lead
    ↓
Webhook retorna respuesta inteligente
    ↓
ManyChat envía respuesta al usuario
    ↓
Usuario accede a Beacons o Hotmart
```

## 🛡️ Seguridad

- Nunca commits `.env` con datos reales
- Usa variables de entorno en producción
- Valida los tokens de ManyChat si es necesario
- Usa HTTPS siempre en producción

## 📝 Logs y Debugging

El webhook registra:
- Estado de clasificación del lead
- Respuesta generada
- Errores de conexión

Para ver los logs en producción:
```bash
# Heroku
heroku logs --tail

# Railway
railway logs

# Render
Ver en el dashboard
```

## 🚨 Troubleshooting

### El webhook no recibe mensajes
- ✅ Verifica que la URL esté correcta en ManyChat
- ✅ Comprueba que el endpoint sea `/webhook` (no `/`)
- ✅ Asegúrate de usar POST, no GET

### Las respuestas no se envían
- ✅ Verifica que el JSON de respuesta sea válido
- ✅ Comprueba que el campo `content.messages` esté bien formado
- ✅ Revisa los logs de ManyChat para errores

### El link de Hotmart no aparece
- ✅ Verifica que la variable `HOTMART_CHECKOUT` esté configurada
- ✅ Comprueba que el link sea válido y accesible
- ✅ Asegúrate de que el mensaje contenga palabras clave "CALIENTE"

## 📞 Soporte

Para problemas o mejoras, abre un issue en el repositorio.

## 📄 Licencia

MIT License - Libre para usar y modificar.

---

**Última actualización:** Mayo 2026
