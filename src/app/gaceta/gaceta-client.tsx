"use client";

import { useCallback, useEffect, useState } from "react";

type GacetaItem = {
  tipo?: string;
  titulo?: string;
  dato?: string;
  fuente?: string;
  url?: string;
  fechaDato?: string;
};

type GacetaData = {
  ok?: boolean;
  emisora?: string;
  emitidoEn?: string;
  nota?: string;
  items?: GacetaItem[];
  mensaje?: string;
};

function fmtFecha(iso?: string) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleString("es-MX", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return String(iso);
  }
}

export default function GacetaClient() {
  const [data, setData] = useState<GacetaData | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    try {
      const r = await fetch("/api/gaceta", { cache: "no-store" });
      const j = (await r.json()) as GacetaData;
      if (j && j.ok) {
        setData(j);
        setError(null);
      } else {
        setError(
          "La Gaceta no está disponible en este momento; reintenta en unos minutos.",
        );
      }
    } catch {
      setError("Sin conexión con la Gaceta; reintenta en unos minutos.");
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
    const t = setInterval(cargar, 5 * 60 * 1000);
    return () => clearInterval(t);
  }, [cargar]);

  const items = data?.items ?? [];

  return (
    <main className="min-h-screen bg-[#05060b] text-slate-200">
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <a
          href="/"
          className="text-xs text-slate-400 hover:text-slate-200 transition-colors"
        >
          ← Volver a la Central
        </a>

        <header className="mt-4 mb-6">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-amber-400/90">
            Boletín oficial de la casa
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white">
            Gaceta Sell-Plus
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Tipo de cambio del día, festivos oficiales y la última versión del
            programa — los mismos renglones que recorren la banda inferior de tu
            punto de venta, actualizados cada 30 minutos.
          </p>
          {data?.emitidoEn ? (
            <p className="mt-2 text-xs text-slate-500">
              Última emisión: {fmtFecha(data.emitidoEn)}
            </p>
          ) : null}
          <button
            onClick={cargar}
            disabled={cargando}
            className="mt-3 rounded-lg border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10 disabled:opacity-50"
          >
            {cargando ? "Consultando…" : "Actualizar ahora"}
          </button>
        </header>

        {error ? (
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
            {error}
          </div>
        ) : null}

        {!error && cargando && !data ? (
          <p className="text-sm text-slate-500">Consultando la Gaceta…</p>
        ) : null}

        <section className="space-y-3">
          {items.map((it, i) => (
            <article
              key={i}
              className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3"
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {it.titulo ?? ""}
              </p>
              {it.dato ? (
                <p className="mt-1 text-xl font-extrabold text-white">
                  {it.dato}
                </p>
              ) : null}
              <p className="mt-1 text-xs text-slate-400">
                Fuente:{" "}
                {it.url ? (
                  <a
                    href={it.url}
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-dotted hover:text-slate-200"
                  >
                    {it.fuente ?? it.url}
                  </a>
                ) : (
                  (it.fuente ?? "Central Sell-Plus (oficial de la casa)")
                )}
                {it.fechaDato ? ` · dato: ${String(it.fechaDato).slice(0, 10)}` : ""}
              </p>
            </article>
          ))}
        </section>

        <footer className="mt-6 border-t border-white/10 pt-4 text-[11px] leading-relaxed text-slate-500">
          <p>{data?.nota ?? ""}</p>
          <p className="mt-1">
            Gaceta Sell-Plus · la emisora vive en la Central y llega a tu
            programa con la 8.3.10 «Cifra Ónice».
          </p>
        </footer>
      </div>
    </main>
  );
}
