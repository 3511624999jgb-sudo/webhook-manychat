from flask import Flask, request, jsonify

app = Flask(__name__)

def clasificar_lead(mensaje):
    mensaje = mensaje.lower()

    caliente = ["comprar", "precio", "cuánto", "quiero", "link", "pago"]
    tibio = ["información", "info", "cómo funciona", "detalles", "interesado"]

    if any(p in mensaje for p in caliente):
        return "caliente"
    elif any(p in mensaje for p in tibio):
        return "tibio"
    else:
        return "frio"

@app.route("/webhook", methods=["POST"])
def webhook():
    data = request.json
    mensaje = data.get("mensaje", "")
    estado = clasificar_lead(mensaje)

    if estado == "caliente":
        respuesta = "Aquí tienes acceso directo: [TU LINK DE PAGO]. Entra ahora."
    
    elif estado == "tibio":
        respuesta = "Te explico rápido: esto te ayuda a lograr [RESULTADO]. ¿Quieres acceso ahora?"
    
    else:
        respuesta = "¿Qué te gustaría lograr exactamente?"

    return jsonify({
        "estado": estado,
        "respuesta": respuesta
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
