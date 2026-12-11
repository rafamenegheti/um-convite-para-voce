// Fundo: céu noturno com aurora, estrelas, lua, estrela cadente e coraçõezinhos subindo.
// Sem JS no navegador — tudo é CSS. As posições vêm de um gerador com semente fixa.

function gerador(semente: number) {
  return () => {
    semente |= 0;
    semente = (semente + 0x6d2b79f5) | 0;
    let t = Math.imul(semente ^ (semente >>> 15), 1 | semente);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const sorte = gerador(20261211);

const ESTRELAS = Array.from({ length: 64 }, () => ({
  x: sorte() * 100,
  y: sorte() * 85,
  tamanho: sorte() < 0.85 ? 1 + sorte() * 1.6 : 2.4 + sorte() * 1.2,
  atraso: -sorte() * 6,
  duracao: 2.4 + sorte() * 4,
}));

const SIMBOLOS = ["💗", "✨", "🤍", "💜", "⭐", "💖", "🦄", "✨"];
const FLUTUANTES = Array.from({ length: 11 }, (_, i) => ({
  simbolo: SIMBOLOS[i % SIMBOLOS.length],
  x: 4 + sorte() * 92,
  tamanho: 11 + sorte() * 12,
  duracao: 14 + sorte() * 14,
  atraso: -sorte() * 26,
  deriva: (sorte() - 0.5) * 120,
  giro: (sorte() - 0.5) * 80,
  opacidade: 0.25 + sorte() * 0.4,
}));

export function CeuMagico() {
  return (
    <div aria-hidden className="ceu pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="aurora aurora-1" />
      <div className="aurora aurora-2" />
      <div className="aurora aurora-3" />

      {ESTRELAS.map((e, i) => (
        <span
          key={i}
          className="estrela"
          style={{
            left: `${e.x.toFixed(2)}%`,
            top: `${e.y.toFixed(2)}%`,
            width: `${e.tamanho.toFixed(2)}px`,
            height: `${e.tamanho.toFixed(2)}px`,
            animationDelay: `${e.atraso.toFixed(2)}s`,
            animationDuration: `${e.duracao.toFixed(2)}s`,
          }}
        />
      ))}

      <div className="lua" />
      <span className="cadente" style={{ top: "14%", left: "78%" }} />
      <span className="cadente" style={{ top: "34%", left: "96%", animationDelay: "5.5s", animationDuration: "13s" }} />

      {FLUTUANTES.map((f, i) => (
        <span
          key={i}
          className="flutuante"
          style={
            {
              left: `${f.x.toFixed(2)}%`,
              fontSize: `${f.tamanho.toFixed(1)}px`,
              animationDuration: `${f.duracao.toFixed(2)}s`,
              animationDelay: `${f.atraso.toFixed(2)}s`,
              "--deriva": `${f.deriva.toFixed(1)}px`,
              "--giro": `${f.giro.toFixed(1)}deg`,
              "--op": f.opacidade.toFixed(2),
            } as React.CSSProperties
          }
        >
          {f.simbolo}
        </span>
      ))}
    </div>
  );
}
