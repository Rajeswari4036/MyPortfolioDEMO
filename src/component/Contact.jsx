import { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <h2 className="section-title">Get In <span>Touch</span></h2>
        <div className="section-divider"></div>
        <p className="section-subtitle">I'm actively looking for my first Full Stack Developer role — let's connect!</p>

        <div className="contact-grid">
          <div className="contact-info">
            <h3>Let's Connect</h3>
            <p>
              I'm a fresh BCA graduate eager to start my career as a Full Stack Developer.
              If you have an entry-level opening, internship, or just want to chat about
              Java, React.js, or MySQL — feel free to reach out!
            </p>

            <div className="contact-items">
              <div className="contact-item">
                <span className="contact-item-icon">📧</span>
                <div>
                  <strong>Email</strong>
                  <span>rajeshwari4036@gmail.com</span>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-item-icon">📱</span>
                <div>
                  <strong>Phone</strong>
                  <span>+91 77085 88275</span>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-item-icon">📍</span>
                <div>
                  <strong>Location</strong>
                  <span>Tenkasi, Tamil Nadu, India</span>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-item-icon">💼</span>
                <div>
                  <strong>LinkedIn</strong>
                  <span>linkedin.com/in/rajeshwari</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form">
            {sent && (
              <div style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid #22c55e', color: '#22c55e', borderRadius: 8, padding: '0.75rem 1rem', marginBottom: '1.25rem', fontSize: '0.9rem' }}>
                ✅ Message sent! I'll get back to you as soon as possible.
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Name</label>
                  <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Your email" required />
                </div>
              </div>
              <div className="form-group">
                <label>Subject</label>
                <input name="subject" value={form.subject} onChange={handleChange} placeholder="e.g. Java Developer Opportunity" required />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea name="message" rows={5} value={form.message} onChange={handleChange} placeholder="Tell me about the role or opportunity..." required />
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', padding: '0.85rem', fontSize: '1rem' }}>
                🚀 Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
