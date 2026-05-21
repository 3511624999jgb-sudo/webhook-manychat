from flask import Flask, request, jsonify
import os

app = Flask(__name__)

# CONFIGURACIÓN DE LINKS
BEACONS_LINK = "https://beacons.ai/spinpacte6"
HOTMART_CHECKOUT = "[PENDIENTE: INSERTA TU LINK DE HOTMART AQUÍ]"

def clasificar_lead(mensaje):
    mensaje = (mensaje or "").lower()
    # Palabras clave para intención de compra inmediata
    caliente = ["comprar", "precio", "cuánto", "quiero", "link", "pago", "checkout", "costo", "valor"]
    # Palabras clave para interés o dudas
    tibio = ["info", "información", "cómo funciona", "detalles", "interesado", "más info", "explicame", "incluye", "qué incluye"]
    
    if any(p in mensaje for p in caliente):
        return "CALIENTE"
    elif any(p in mensaje for p in tibio):
        return "TIBIO"
    else:
        return "FRIO"

def generar_respuesta(estado):
    if estado == "CALIENTE":
        return f"¡Excelente decisión! Aquí tienes el acceso directo al pago para que empieces ya: {HOTMART_CHECKOUT}"
    elif estado == "TIBIO":
        return f"Claro, aquí tienes todos los detalles y opciones en mi Beacons: {BEACONS_LINK}. ¿Tienes alguna duda específica?"
    else:
        return "¡Hola! Veo que estás interesado. ¿Qué es lo que más te gustaría lograr o qué dudas tienes para ayudarte mejor?"

@app.route('/webhook', methods=['POST'])
def webhook():
    # ManyChat envía los datos en el body del POST
    data = request.json or {}
    # Intentamos obtener el mensaje de varios campos comunes en ManyChat
    mensaje = data.get("mensaje") or data.get("last_text_input") or data.get("content", {}).get("text", "")
    
    estado = clasificar_lead(mensaje)
    respuesta = generar_respuesta(estado)
    
    # Retornamos un formato que ManyChat puede interpretar fácilmente
    return jsonify({
        "version": "v2",
        "content": {
            "messages": [
                {
                    "type": "text",
                    "text": respuesta
                }
            ]
        },
        "estado_interno": estado # Para seguimiento en el log
    }), 200

@app.route('/', methods=['GET'])
def health_check():
    return "Webhook activo y funcionando. Listo para ManyChat.", 200

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port)
