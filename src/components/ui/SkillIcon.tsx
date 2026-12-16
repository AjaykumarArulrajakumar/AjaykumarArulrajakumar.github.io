import { skillIcons } from "@/data/content";
import { asset } from "@/lib/asset";

/** Brand logo when the tool has one, otherwise a matching line icon. */
export default function SkillIcon({
  sym,
  logo,
  size = 18,
  invert = false,
  className = "",
}: {
  sym: string;
  logo: string | null;
  size?: number;
  invert?: boolean;
  className?: string;
}) {
  if (logo)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={asset(logo)} alt="" width={size} height={size} className={`${invert ? "brightness-0 invert" : ""} ${className}`} />;
  const d = skillIcons[sym];
  if (!d) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      dangerouslySetInnerHTML={{ __html: d }}
    />
  );
}
