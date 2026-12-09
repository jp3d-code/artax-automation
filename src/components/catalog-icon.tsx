import { AudioLines, Cable, ClipboardCheck, Cpu, Gauge, Monitor, Network, PanelsTopLeft, Wrench, Zap } from "lucide-react";

const catalogIcons = {
  cable: Cable,
  clipboard: ClipboardCheck,
  cpu: Cpu,
  gauge: Gauge,
  monitor: Monitor,
  network: Network,
  panels: PanelsTopLeft,
  wrench: Wrench,
  zap: Zap,
};

export function CatalogIcon({ name, size = 23 }: { name: string; size?: number }) {
  const Icon = catalogIcons[name as keyof typeof catalogIcons] ?? AudioLines;
  return <Icon size={size} strokeWidth={1.7} aria-hidden="true" />;
}
