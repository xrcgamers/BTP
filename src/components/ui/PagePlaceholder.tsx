interface Props {
  eyebrow: string;
  title: string;
  description: string;
}

export default function PagePlaceholder({ eyebrow, title, description }: Props) {
  return (
    <section className="page-placeholder">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-placeholder-copy">{description}</p>
    </section>
  );
}
