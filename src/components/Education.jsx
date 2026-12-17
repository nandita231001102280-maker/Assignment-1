import Section from "./Section.jsx";

// Replace the placeholders with your details
const education = [
  { course: "BCA (Hons)", place: "Your college name", year: "Start year - present" },
  { course: "Higher Secondary (Class XII)", place: "Your school name", year: "Passing year" },
];

export default function Education() {
  return (
    <Section id="education" heading="Education">
      {education.map((item) => (
        <article key={item.course}>
          <h3>{item.course}</h3>
          <p>{item.place}, {item.year}</p>
        </article>
      ))}
    </Section>
  );
}
