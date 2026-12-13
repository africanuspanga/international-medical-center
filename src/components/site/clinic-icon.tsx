import { Bone, Droplets, HeartPulse, Microscope, Stethoscope, Venus, type LucideProps } from "lucide-react";

type IconProps = LucideProps & { name: string };

function Tooth(props: LucideProps) {
  const { size = 24, strokeWidth = 1.5, ...rest } = props;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <path d="M7.5 3.2c-2.6 0-4.3 2.2-4 5.1.3 2.2 1.4 3.6 1.9 5.6.6 2.6.9 7 2.6 7 1.6 0 1.6-3.4 2.3-5.4.4-1.2 1-1.6 1.7-1.6s1.3.4 1.7 1.6c.7 2 .7 5.4 2.3 5.4 1.7 0 2-4.4 2.6-7 .5-2 1.6-3.4 1.9-5.6.3-2.9-1.4-5.1-4-5.1-1.8 0-2.7 1-4.5 1s-2.7-1-4.5-1Z" />
    </svg>
  );
}

function Stomach(props: LucideProps) {
  const { size = 24, strokeWidth = 1.5, ...rest } = props;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <path d="M9 2v4.5c0 1.6-.9 2.6-2.3 3.4C4.5 11.2 3 13.4 3 16.2 3 19.4 5.6 22 8.8 22c2.4 0 3.8-1.2 5.2-2.6 1.3-1.3 2.4-2 4-2.4 1.8-.4 3-2 3-3.9V10a5 5 0 0 0-5-5h-.5A2.5 2.5 0 0 0 13 7.5V9" />
      <path d="M13 9c0 2.5-1.5 4-4 4" />
    </svg>
  );
}

const ICONS: Record<string, (p: LucideProps) => React.ReactNode> = {
  venus: Venus,
  // "sparkles" kept as a key so existing CMS rows still resolve
  sparkles: Droplets,
  droplets: Droplets,
  tooth: Tooth,
  bone: Bone,
  microscope: Microscope,
  "heart-pulse": HeartPulse,
  stomach: Stomach,
  stethoscope: Stethoscope,
};

export function ClinicIcon({ name, ...props }: IconProps) {
  const Icon = ICONS[name] ?? Stethoscope;
  return <Icon aria-hidden="true" strokeWidth={1.5} {...props} />;
}
