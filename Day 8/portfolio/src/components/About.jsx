import styles from "./About.module.css";

function About() {
  return (
    <section className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>About Me</h1>

        <p className={styles.subtitle}>
          MERN Stack Developer • AI Enthusiast
        </p>

        <p className={styles.description}>
          I build modern web applications with clean UI and scalable
          architecture. Passionate about solving real-world problems
          using technology and continuously improving my skills.
        </p>

        <button className={styles.button}>Contact Me</button>
      </div>
    </section>
  );
}

export default About;