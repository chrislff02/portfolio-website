function About() {
  return (
    <section className="about" id="about">
      {/* Section Command */}
      <p className="section-command">&gt; OPEN ABOUT.TXT</p>

      <div className="about-container">
        {/* Quick Info */}
        <div className="about-info">
          <p>
            <span>ROLE</span>
            Software Developer
          </p>

          <p>
            <span>EDUCATION</span>
            B.S. Computer Science
            <br />
            Kean University
            <br />
            Summa Cum Laude
          </p>

          <p>
            <span>LOCATION</span>
            New Jersey
          </p>

          <p>
            <span>FOCUS</span>
            Software Dev / Web Dev / Machine Learning / Data & Analytics
          </p>
        </div>

        {/* About Text */}
        <div className="about-text">
          <h2>ABOUT</h2>

          <p>
            I'm a Computer Science graduate from Kean University who likes
            building software end to end, from database schemas and REST APIs
            to the interfaces people actually use. My projects range from
            full-stack web apps to machine learning models and a real-time
            network traffic analyzer.
          </p>

          <p>
            Since 2020 I've also worked as a longshoreman, coordinating with
            ship crews and teams of 10–20 under time-critical, safety-critical
            procedures. It taught me to work carefully under pressure, and I
            bring that same care to the software I build. I speak English and
            Spanish.
          </p>

          {/* Current Activities */}
          <h2>CURRENTLY</h2>

          <p>&gt; Open to entry-level software engineering & data roles</p>
          <p>&gt; Building and refining projects</p>
          <p>&gt; Practicing algorithms and problem solving</p>
        </div>
      </div>
    </section>
  );
}

export default About;
