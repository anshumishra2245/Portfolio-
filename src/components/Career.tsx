import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container" id="career">
      <div className="career-container">
        <h2>
          Experience <span>&</span>
          <br /> Education
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Lead Developer</h4>
                <h5>E-Waste Management Project</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Architected a web-based e-waste disposal portal using Python, Django,
              and SQLite ORM. Integrated CSRF defense, form validation, and Django
              Admin management to promote responsible recycling.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Dev</h4>
                <h5>Workout &amp; Diet Website</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Engineered a responsive fitness web platform delivering personalized
              workout routines and nutrition plans with smooth cross-device UX.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack &amp; AI</h4>
                <h5>Edunet Foundation (AICTE &amp; EY)</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Next Gen Employability Student Development Program focused on Full Stack
              Web Development integrated with intelligent AI developer tooling.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI-ML Virtual Intern</h4>
                <h5>Eduskills Foundation</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Trained in applied machine learning pipelines, predictive analysis,
              data normalization, and model evaluation techniques.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Cybersecurity Intern</h4>
                <h5>Cisco Netacad</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Practiced network security architectures, threat mitigation, data integrity
              standards, and security controls across modern systems.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Placement Coordinator</h4>
                <h5>Inderprastha Eng. College</h5>
              </div>
              <h3>LEAD</h3>
            </div>
            <p>
              Assisted in managing campus recruitment drives, student career alignment,
              and placement committee communications.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in CSE</h4>
                <h5>Inderprastha Eng. College</h5>
              </div>
              <h3>2027</h3>
            </div>
            <p>
              B.Tech in Computer Science &amp; Engineering (2023–2027) | CGPA: 6.0/10.0 |
              Ghaziabad, India. Focused on Data Structures, OOP, and Software Systems.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Secondary (XII)</h4>
                <h5>St. Joseph Public School</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              CBSE Science Stream (Percentage: 72.80%) | Samastipur, India. Strong
              foundation in mathematics, physics, and computing logic.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
