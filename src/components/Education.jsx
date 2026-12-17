import Section from "./Section.jsx";

// Replace the placeholders with your details
const education = [
  { course: "BCA (Hons)", place: "Techno India University", year: "2023 - 2027" },
  { course: "Higher Secondary (Class XII)", place: "Barrackpore Girls' High School", year: "2021" },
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
