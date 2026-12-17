import type { Metadata } from "next";
import GacetaClient from "./gaceta-client";

export const metadata: Metadata = {
  title: "Gaceta Sell-Plus",
  description:
    "El boletín oficial de la casa: tipo de cambio del día, festivos oficiales y la última versión de Sell-Plus.",
};

export default function GacetaPage() {
  return <GacetaClient />;
}
