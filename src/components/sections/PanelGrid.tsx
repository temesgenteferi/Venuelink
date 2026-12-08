import { FramedPanel } from "@/components/ui/FramedPanel";
import styles from "./PanelGrid.module.css";

type PanelItem = { step?: string; title: string; body: string };

type PanelGridProps = {
  items: PanelItem[];
  columns?: 2 | 3 | 4;
  standalone?: boolean;
};

export function PanelGrid({ items, columns = 3, standalone = false }: PanelGridProps) {
  return (
    <ul className={`${styles.grid} ${styles[`cols${columns}`]}`}>
      {items.map((item) => (
        <li key={item.title}>
          <FramedPanel step={item.step} title={item.title} body={item.body} standalone={standalone} />
        </li>
      ))}
    </ul>
  );
}
