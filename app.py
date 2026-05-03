from flask import Flask, request, jsonify  
import os  
  
app = Flask(__name__)  
  
def clasificar_lead(mensaje):  
    mensaje = (mensaje or "").lower()  
    caliente = ["comprar","precio","cuánto","quiero","link","pago"]  
    tibio = ["info","información","cómo funciona","detalles","interesado"]  
    if any(p in mensaje for p in caliente):  
        return "CALIENTE"  
    elif any(p in mensaje for p in tibio):  
        return "TIBIO"  
    else:  
        return "FRIO"  
  
def generar_respuesta(estado):  
    if estado == "CALIENTE":  
        return "Acceso directo aquí: [TU LINK DE PAGO]. Entra ahora."  
    elif estado == "TIBIO":  
        return "Te explico rápido. ¿Quieres acceso ahora?"  
    else:  
        return "¿Qué te gustaría lograr exactamente?"  
  
@app.route('/webhook', methods=['POST'])  
def webhook():  
    data = request.json or {}  
    mensaje = data.get("mensaje") or data.get("last_text_input") or ""  
    estado = clasificar_lead(mensaje)  
    respuesta = generar_respuesta(estado)  
    return jsonify({"estado":estado,"respuesta":respuesta}), 200  
  
if __name__ == '__main__':  
    port = int(os.environ.get('PORT', 5000))  
    app.run(host='0.0.0.0', port=port)