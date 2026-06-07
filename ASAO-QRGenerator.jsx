import { useEffect, useRef, useState } from 'react';

export default function ASAOQRGenerator() {
  const [qrReady, setQrReady] = useState(false);
  const refEncinos = useRef(null);
  const refMonteOlivo = useRef(null);

  useEffect(() => {
    if (window.QRCode) {
      setQrReady(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';
    script.onload = () => setQrReady(true);
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    if (!qrReady) return;

    // Los Encinos
    if (refEncinos.current) {
      refEncinos.current.innerHTML = '';
      new window.QRCode(refEncinos.current, {
        text: 'https://opulent-nexus-slots.lovable.app?src=qr_encinos',
        width: 240,
        height: 240,
        colorDark: '#111',
        colorLight: '#fff',
        correctLevel: window.QRCode.CorrectLevel.H,
      });
    }

    // Monte Olivo
    if (refMonteOlivo.current) {
      refMonteOlivo.current.innerHTML = '';
      new window.QRCode(refMonteOlivo.current, {
        text: 'https://opulent-nexus-slots.lovable.app?src=qr_monte_olivo',
        width: 240,
        height: 240,
        colorDark: '#111',
        colorLight: '#fff',
        correctLevel: window.QRCode.CorrectLevel.H,
      });
    }
  }, [qrReady]);

  const downloadQR = (refElement, filename) => {
    const canvas = refElement.current?.querySelector('canvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `${filename}.png`;
    link.click();
  };

  return (
    <div style={{
      fontFamily: "'DM Sans', system-ui, sans-serif",
      background: '#0A0B12',
      minHeight: '100vh',
      color: '#F0F0FF',
      padding: '32px 20px',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        <h1 style={{
          fontSize: 48,
          fontWeight: 800,
          marginBottom: 8,
          background: 'linear-gradient(135deg, #fff 30%, #FF6B2B 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          display: 'inline-block',
        }}>
          ASAO QR Codes
        </h1>
        <p style={{ fontSize: 14, color: 'rgba(240,240,255,.45)', marginTop: 12 }}>
          Códigos QR listos para imprimir · Zamora, Michoacán
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: 32,
        marginBottom: 48,
      }}>
        {/* Los Encinos */}
        <div style={{
          background: 'rgba(255,255,255,.025)',
          border: '1px solid rgba(255,255,255,.07)',
          borderRadius: 20,
          padding: 24,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}>
          <div style={{ fontSize: 32, marginBottom: 16 }}>🌲</div>
          <h2 style={{
            fontSize: 18,
            fontWeight: 700,
            marginBottom: 8,
            color: '#FF6B2B',
          }}>
            Los Encinos
          </h2>
          <p style={{
            fontSize: 12,
            color: 'rgba(240,240,255,.45)',
            marginBottom: 20,
            textAlign: 'center',
          }}>
            Escanea para pedir desde Los Encinos
          </p>

          <div
            ref={refEncinos}
            style={{
              background: '#fff',
              padding: 12,
              borderRadius: 12,
              marginBottom: 20,
              boxShadow: '0 4px 24px rgba(0,0,0,.35)',
            }}
          />

          <button
            onClick={() => downloadQR(refEncinos, 'ASAO-Los-Encinos')}
            style={{
              width: '100%',
              background: '#FF6B2B',
              border: 'none',
              borderRadius: 12,
              padding: '12px 16px',
              color: '#fff',
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'opacity .2s',
            }}
            onMouseOver={(e) => (e.target.style.opacity = '0.9')}
            onMouseOut={(e) => (e.target.style.opacity = '1')}
          >
            ⬇️ Descargar PNG
          </button>

          <div style={{
            marginTop: 16,
            padding: 12,
            background: 'rgba(255,107,43,.06)',
            border: '1px solid rgba(255,107,43,.16)',
            borderRadius: 10,
            fontSize: 11,
            color: 'rgba(255,107,43,.75)',
            textAlign: 'center',
            lineHeight: 1.6,
          }}>
            URL: opulent-nexus-slots.lovable.app<br />
            ?src=qr_encinos
          </div>
        </div>

        {/* Monte Olivo */}
        <div style={{
          background: 'rgba(255,255,255,.025)',
          border: '1px solid rgba(255,255,255,.07)',
          borderRadius: 20,
          padding: 24,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}>
          <div style={{ fontSize: 32, marginBottom: 16 }}>🫒</div>
          <h2 style={{
            fontSize: 18,
            fontWeight: 700,
            marginBottom: 8,
            color: '#25D366',
          }}>
            Monte Olivo
          </h2>
          <p style={{
            fontSize: 12,
            color: 'rgba(240,240,255,.45)',
            marginBottom: 20,
            textAlign: 'center',
          }}>
            Escanea para pedir desde Monte Olivo
          </p>

          <div
            ref={refMonteOlivo}
            style={{
              background: '#fff',
              padding: 12,
              borderRadius: 12,
              marginBottom: 20,
              boxShadow: '0 4px 24px rgba(0,0,0,.35)',
            }}
          />

          <button
            onClick={() => downloadQR(refMonteOlivo, 'ASAO-Monte-Olivo')}
            style={{
              width: '100%',
              background: '#25D366',
              border: 'none',
              borderRadius: 12,
              padding: '12px 16px',
              color: '#fff',
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'opacity .2s',
            }}
            onMouseOver={(e) => (e.target.style.opacity = '0.9')}
            onMouseOut={(e) => (e.target.style.opacity = '1')}
          >
            ⬇️ Descargar PNG
          </button>

          <div style={{
            marginTop: 16,
            padding: 12,
            background: 'rgba(37,211,102,.06)',
            border: '1px solid rgba(37,211,102,.16)',
            borderRadius: 10,
            fontSize: 11,
            color: 'rgba(37,211,102,.75)',
            textAlign: 'center',
            lineHeight: 1.6,
          }}>
            URL: opulent-nexus-slots.lovable.app<br />
            ?src=qr_monte_olivo
          </div>
        </div>
      </div>

      {/* Instrucciones */}
      <div style={{
        background: 'rgba(255,255,255,.025)',
        border: '1px solid rgba(255,255,255,.07)',
        borderRadius: 20,
        padding: 24,
      }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>
          📋 Instrucciones de uso
        </h3>
        <ol style={{
          fontSize: 13,
          color: 'rgba(240,240,255,.65)',
          lineHeight: 1.8,
          paddingLeft: 20,
        }}>
          <li style={{ marginBottom: 12 }}>
            <strong>Descarga cada código QR</strong> haciendo clic en el botón "Descargar PNG"
          </li>
          <li style={{ marginBottom: 12 }}>
            <strong>Imprime en alta resolución</strong> (300 DPI mínimo) para mejor escaneo
          </li>
          <li style={{ marginBottom: 12 }}>
            <strong>Coloca los códigos</strong> en puntos estratégicos de cada zona (entradas, tiendas, postes)
          </li>
          <li style={{ marginBottom: 12 }}>
            <strong>Cada QR es único</strong> — lleva un parámetro {`?src=qr_`}zona para rastrear conversiones
          </li>
          <li>
            <strong>Prueba antes</strong> — escanea con tu teléfono para verificar que llegue a la landing correcta
          </li>
        </ol>
      </div>

      <div style={{
        textAlign: 'center',
        marginTop: 32,
        fontSize: 11,
        color: 'rgba(255,255,255,.15)',
      }}>
        ASAO · Zamora, Michoacán · Generador de Códigos QR
      </div>
    </div>
  );
}
