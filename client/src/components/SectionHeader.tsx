type Props = {
  eyebrow: string;
  title: string;
  text?: string;
  center?: boolean;
};

export default function SectionHeader({ eyebrow, title, text, center = false }: Props) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="display-title mt-5 text-[clamp(3.3rem,7vw,5.25rem)]">{title}</h2>
      {text && <p className="mt-6 text-lg leading-8 text-muted">{text}</p>}
    </div>
  );
}
