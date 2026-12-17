import Section from "./Section.jsx";

// Keep only the skills you actually know
const skills = ["HTML", "CSS", "JavaScript", "React", "Python", "Git and GitHub"];

export default function Skills() {
  return (
    <Section id="skills" heading="Skills">
      <ul className="skills">
        {skills.map((skill) => <li key={skill}>{skill}</li>)}
      </ul>
    </Section>
  );
}
