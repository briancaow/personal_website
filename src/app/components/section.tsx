export default function Section(props: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={props.className}>
      <h2 className="font-sans text-sm uppercase tracking-widest font-medium opacity-60 pb-3">
        {props.title}
      </h2>
      {props.children}
    </section>
  );
}
