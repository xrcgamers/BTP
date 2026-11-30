import { programs } from "../data/programs";

export default function ProgramsPage() {
  return (
    <section className="programs-page">
      <header className="programs-page-hero">
        <p className="eyebrow">Programs</p>
        <h1>HOW WE<br />WALK TOGETHER.</h1>
        <p>
          BTP&apos;s approach brings together mentorship, discipleship,
          fellowship, support, practical development, camps and service.
        </p>
      </header>

      <div className="programs-page-list">
        {programs.map((program) => (
          <article key={program.id}>
            <span>{program.number}</span>
            <h2>{program.title}</h2>
            <p>{program.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
