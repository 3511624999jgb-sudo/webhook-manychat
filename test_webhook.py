#!/usr/bin/env python3
"""
Script de prueba para validar el webhook con diferentes tipos de mensajes.
Prueba los 3 estados: CALIENTE, TIBIO, FRIO
"""

import requests
import json
from typing import Dict, Any

# URL del webhook (cambiar según donde esté desplegado)
WEBHOOK_URL = "http://localhost:5000/webhook"

def test_webhook(mensaje: str, estado_esperado: str) -> Dict[str, Any]:
    """
    Prueba el webhook con un mensaje específico.
    
    Args:
        mensaje: El mensaje a enviar
        estado_esperado: El estado esperado (CALIENTE, TIBIO, FRIO)
    
    Returns:
        Dict con la respuesta del webhook
    """
    payload = {"mensaje": mensaje}
    
    try:
        response = requests.post(WEBHOOK_URL, json=payload)
        response.raise_for_status()
        data = response.json()
        
        estado_real = data.get("estado_interno", "DESCONOCIDO")
        respuesta = data.get("content", {}).get("messages", [{}])[0].get("text", "")
        
        # Validar resultado
        resultado = "✅ PASS" if estado_real == estado_esperado else "❌ FAIL"
        
        print(f"\n{resultado}")
        print(f"  Mensaje: '{mensaje}'")
        print(f"  Estado esperado: {estado_esperado}")
        print(f"  Estado real: {estado_real}")
        print(f"  Respuesta: {respuesta}")
        
        return {
            "mensaje": mensaje,
            "estado_esperado": estado_esperado,
            "estado_real": estado_real,
            "respuesta": respuesta,
            "exitoso": estado_real == estado_esperado
        }
    
    except requests.exceptions.ConnectionError:
        print(f"❌ ERROR: No se puede conectar a {WEBHOOK_URL}")
        print("   Asegúrate de que el webhook está corriendo.")
        return {"error": "Connection error"}
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        return {"error": str(e)}

def main():
    print("=" * 70)
    print("🧪 PRUEBAS DEL WEBHOOK MANYCHAT")
    print("=" * 70)
    
    # Casos de prueba para CALIENTE
    print("\n🔥 PRUEBAS CALIENTE (Intención de compra inmediata)")
    print("-" * 70)
    casos_caliente = [
        "quiero comprar",
        "cuál es el precio",
        "quiero acceso ahora",
        "dame el link de pago",
        "cuánto cuesta",
    ]
    
    resultados_caliente = []
    for caso in casos_caliente:
        resultado = test_webhook(caso, "CALIENTE")
        resultados_caliente.append(resultado)
    
    # Casos de prueba para TIBIO
    print("\n\n🌡️ PRUEBAS TIBIO (Interés pero con dudas)")
    print("-" * 70)
    casos_tibio = [
        "dame más información",
        "cómo funciona esto",
        "estoy interesado",
        "qué incluye",
        "me explicas los detalles",
    ]
    
    resultados_tibio = []
    for caso in casos_tibio:
        resultado = test_webhook(caso, "TIBIO")
        resultados_tibio.append(resultado)
    
    # Casos de prueba para FRIO
    print("\n\n❄️ PRUEBAS FRIO (Sin intención clara)")
    print("-" * 70)
    casos_frio = [
        "hola",
        "qué tal",
        "buenas noches",
        "??",
        "no sé",
    ]
    
    resultados_frio = []
    for caso in casos_frio:
        resultado = test_webhook(caso, "FRIO")
        resultados_frio.append(resultado)
    
    # Resumen
    print("\n\n" + "=" * 70)
    print("📊 RESUMEN DE PRUEBAS")
    print("=" * 70)
    
    todos_resultados = resultados_caliente + resultados_tibio + resultados_frio
    exitosos = sum(1 for r in todos_resultados if r.get("exitoso", False))
    total = len(todos_resultados)
    
    print(f"\n✅ Pruebas exitosas: {exitosos}/{total}")
    print(f"📈 Tasa de éxito: {(exitosos/total)*100:.1f}%")
    
    if exitosos == total:
        print("\n🎉 ¡TODAS LAS PRUEBAS PASARON! El webhook está listo para producción.")
    else:
        print(f"\n⚠️ {total - exitosos} pruebas fallaron. Revisa la configuración.")

if __name__ == "__main__":
    main()
