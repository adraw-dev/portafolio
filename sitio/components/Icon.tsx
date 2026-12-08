import { ICONS, type IconName } from "@/lib/icons";

/** Icono Solar (Iconify) en línea; hereda color con currentColor. */
export default function Icon({ name, size = 20, label }: { name: IconName; size?: number; label?: string }) {
  const i = ICONS[name];
  return (
    <svg
      width={size}
      height={size}
      viewBox={i.viewBox}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
      className="icon"
      dangerouslySetInnerHTML={{ __html: i.body }}
    />
  );
}
