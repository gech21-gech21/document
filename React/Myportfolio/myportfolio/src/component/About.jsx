import React from "react";
import getahun from "../image/getahun.jpg";
function About() {
  return (
    <div>
      <h2>About</h2>
      <img src={getahun} alt="" />
      <p>
        {" "}
        hi my name <strong>Getahun Fikade</strong> I'am computer sciences
        student today at Debre brehan univrsity.{" "}
      </p>

      <h2>Skill</h2>
      <p>
        I am committed to continuing my education and applying my skills to keep
        up with modern technology
      </p>

      <ul>
        <li>HTML :85%</li>
        <li>CSS :60%</li>
        <li>Python :50%</li>
        <li>Java script:60%</li>
        <li>React:50%</li>
      </ul>
    </div>
  );
}

export default About;
