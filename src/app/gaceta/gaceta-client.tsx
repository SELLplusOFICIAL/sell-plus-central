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

type ProductoCanasta = {
  clave: string;
  nombre: string;
  presentacion: string;
  promedio: number | null;
  min: number | null;
  max: number | null;
  tiendas: number;
  fecha: string | null;
  criterio?: string;
  presentacionObservada?: string;
};

type GacetaData = {
  ok?: boolean;
  emisora?: string;
  emitidoEn?: string;
  nota?: string;
  items?: GacetaItem[];
  canasta?: {
    actualizadoEn?: string;
    ciudad?: string;
    fuente?: string;
    urlFuente?: string;
    metodo?: string;
    productos?: ProductoCanasta[];
  };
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

function fmtDinero(n: number | null | undefined) {
  if (n === null || n === undefined) return "—";
  return `$${Number(n).toFixed(2)}`;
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
  const canasta = data?.canasta;
  const productos = (canasta?.productos ?? []).filter(
    (p) => p.promedio !== null && p.promedio !== undefined,
  );
  const sinDatos = (canasta?.productos ?? []).length - productos.length;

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
            Precios oficiales de la canasta básica (PROFECO), costo de la
            canasta completa, tipo de cambio del día y festivos oficiales —
            los mismos renglones que recorren la banda inferior de tu punto de
            venta, actualizados cada 30 minutos.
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

        {canasta && productos.length > 0 ? (
          <section className="mb-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
              <h2 className="text-lg font-extrabold tracking-tight text-white">
                Canasta básica · 24 alimentos
              </h2>
              {canasta.ciudad ? (
                <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-0.5 text-[11px] font-semibold text-amber-200">
                  Referencia: {canasta.ciudad}
                </span>
              ) : null}
            </div>
            <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]">
              {productos.map((p, i) => (
                <div
                  key={p.clave}
                  className={`flex items-baseline justify-between gap-3 px-4 py-2.5 ${
                    i % 2 === 1 ? "bg-white/[0.03]" : ""
                  } ${i === 0 ? "border-t-0" : "border-t border-white/[0.07]"}`}
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-100">
                      {p.nombre}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {p.presentacion}
                      {p.fecha ? ` · observado: ${p.fecha}` : ""}
                      {p.tiendas ? ` · ${p.tiendas} tiendas` : ""}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-base font-extrabold text-white">
                      {fmtDinero(p.promedio)}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {fmtDinero(p.min)} – {fmtDinero(p.max)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
              Precio promedio, mínimo y máximo observados por PROFECO{" "}
              {canasta.ciudad ? `en ${canasta.ciudad}` : ""}. {canasta.metodo}
            </p>
            {sinDatos > 0 ? (
              <p className="mt-1 text-[11px] text-amber-300/80">
                {sinDatos} alimento(s) sin precio observado en la última
                cosecha; se muestran en cuanto PROFECO publique datos.
              </p>
            ) : null}
          </section>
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
                <p
                  className={`mt-1 font-extrabold text-white ${
                    it.tipo === "canasta" || it.tipo === "canasta_pacic"
                      ? "text-sm font-semibold leading-relaxed"
                      : "text-xl"
                  }`}
                >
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
            programa desde la 8.3.10 «Cifra Ónice»; la canasta básica entra
            con la 8.3.11 «Cifra Granate».
          </p>
        </footer>
      </div>
    </main>
  );
}
