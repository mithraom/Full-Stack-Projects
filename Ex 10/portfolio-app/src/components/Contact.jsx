import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addMessage } from '../redux/slices/contactSlice';

function Contact({ profile }) {
  // useState: controlled form fields, local to this component.
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const dispatch = useDispatch();
  const messageCount = useSelector((state) => state.contact.messages.length);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    // Redux: persist the message centrally so any component (e.g. Footer)
    // can read how many messages have been sent, without prop drilling.
    dispatch(addMessage({ ...form, sentAt: new Date().toISOString() }));
    setForm({ name: '', email: '', message: '' });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="section">
      <p className="section-index">§ 04</p>
      <h2 className="section-title">Contact</h2>

      <div className="about-grid">
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" value={form.name} onChange={handleChange} required />
          </label>
          <label>
            Email
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </label>
          <label>
            Message
            <textarea name="message" rows="4" value={form.message} onChange={handleChange} required />
          </label>
          <button type="submit" className="submit-btn">
            Send message
          </button>
          {submitted && <p className="form-status">Message queued in the Redux store — thank you!</p>}
        </form>

        <div>
          <h3>Reach directly</h3>
          <ul className="contact-list">
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>{profile.phone}</li>
            <li>{profile.location}</li>
          </ul>
          <p className="mono small-note">Messages stored this session: {messageCount}</p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
