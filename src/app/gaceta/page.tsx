import type { Metadata } from "next";
import GacetaClient from "./gaceta-client";

export const metadata: Metadata = {
  title: "Gaceta Sell-Plus",
  description:
    "El boletín oficial de la casa: precios oficiales de la canasta básica (PROFECO), costo de la canasta completa, tipo de cambio del día y festivos oficiales.",
};

export default function GacetaPage() {
  return <GacetaClient />;
}
