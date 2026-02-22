import React from "react";
import style from "../style/contact.module.css";
function Contact() {
  return (
    <div className={style.contactContaner}>
      <h1 className={style.contactus}>Countact us</h1>
      <form className={style.form}>
        <h3>your name</h3>
        <br />
        <input type="text" />
        <br />
        <h3>your Email</h3>
        <br />
        <input type="email" />
        <br />
        <h3>Subject</h3>
        <textarea placeholder="subject..." rows={6}></textarea>
        <br />
        <button type="submit"> submit</button>
      </form>
    </div>
  );
}

export default Contact;
