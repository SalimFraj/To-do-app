import React, { useState, useRef, useContext } from "react";
import { NotificationContext } from "../context/NotificationContext";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("general");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const messageRef = useRef();
  const [status, setStatus] = useState(null);
  const { addNotification } = useContext(NotificationContext);

  const contactMethods = [
    {
      icon: "📧",
      title: "Email Us",
      description: "Send us a message anytime",
      value: "hello@tidyapp.com",
      action: "Copy"
    },
    {
      icon: "💬",
      title: "Live Chat",
      description: "We're here to help",
      value: "Start Chat",
      action: "Chat"
    },
    {
      icon: "📞",
      title: "Call Us",
      description: "Mon-Fri from 9am to 5pm",
      value: "+1 (555) 123-4567",
      action: "Call"
    },
    {
      icon: "📍",
      title: "Visit Us",
      description: "Come say hello at our office",
      value: "123 Innovation St, Tech City",
      action: "Map"
    }
  ];

  const categories = [
    { value: "general", label: "General Inquiry" },
    { value: "support", label: "Technical Support" },
    { value: "feedback", label: "Product Feedback" },
    { value: "feature", label: "Feature Request" },
    { value: "bug", label: "Bug Report" },
    { value: "business", label: "Business Inquiry" }
  ];

  function handleSubmit(e) {
    e.preventDefault();
    const message = messageRef.current?.value || "";

    if (!name.trim() || !email.trim() || !subject.trim()) {
      setStatus({ type: "error", text: "Please fill in all required fields." });
      addNotification({
        title: 'Missing information',
        message: 'Please fill in all required fields',
        type: 'error'
      });
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      addNotification({
        title: 'Invalid email',
        message: 'Please check your email address',
        type: 'error'
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      console.log("Contact form submitted:", { name, email, subject, category, message });
      
      setStatus({ 
        type: "success", 
        text: `Thanks ${name}! We'll get back to you within 24 hours.` 
      });
      
      addNotification({
        title: 'Message sent!',
        message: `We've received your ${category} request`,
        type: 'success'
      });

      // Reset form
      setName("");
      setEmail("");
      setSubject("");
      setCategory("general");
      if (messageRef.current) messageRef.current.value = "";
      setIsSubmitting(false);

      // Hide success message after 5 seconds
      setTimeout(() => setStatus(null), 5000);
    }, 1500);
  }

  function handleContactAction(method, index) {
    switch(method.action) {
      case "Copy":
        navigator.clipboard.writeText(method.value);
        addNotification({
          title: 'Copied!',
          message: `${method.title} address copied to clipboard`,
          type: 'success'
        });
        break;
      case "Chat":
        addNotification({
          title: 'Live Chat',
          message: 'Connecting you with our support team...',
          type: 'info'
        });
        break;
      case "Call":
        addNotification({
          title: 'Call Us',
          message: `Calling ${method.value}`,
          type: 'info'
        });
        break;
      case "Map":
        addNotification({
          title: 'Get Directions',
          message: 'Opening maps with our location...',
          type: 'info'
        });
        break;
    }
  }

  return (
    <section className="contact-page">
      <div className="contact-hero">
        <h1>Get in Touch</h1>
        <p className="lead">We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
      </div>

      <div className="contact-layout">
        {/* Contact Information */}
        <div className="contact-info-section">
          <div className="contact-info-card">
            <h2>Let's start a conversation</h2>
            <p className="contact-description">
              Whether you have questions about features, need technical support, 
              or want to share feedback, we're here to help you succeed with Tidy.
            </p>

            <div className="contact-methods">
              {contactMethods.map((method, index) => (
                <div 
                  key={index} 
                  className="contact-method-card"
                  onClick={() => handleContactAction(method, index)}
                >
                  <div className="method-icon">{method.icon}</div>
                  <div className="method-info">
                    <h4>{method.title}</h4>
                    <p>{method.description}</p>
                    <span className="method-value">{method.value}</span>
                  </div>
                  <button className="method-action">{method.action}</button>
                </div>
              ))}
            </div>

            <div className="contact-stats">
              <div className="stat">
                <div className="stat-number">24h</div>
                <div className="stat-label">Avg. Response Time</div>
              </div>
              <div className="stat">
                <div className="stat-number">98%</div>
                <div className="stat-label">Satisfaction Rate</div>
              </div>
              <div className="stat">
                <div className="stat-number">1000+</div>
                <div className="stat-label">Happy Users</div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-section">
          <div className="contact-form-card">
            <div className="form-header">
              <h2>Send us a message</h2>
              <p>Fill out the form below and we'll get back to you soon.</p>
            </div>

            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="name" className="required">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="required">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    required
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="required">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="What is this regarding?"
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div className="form-group">
                <label htmlFor="category">
                  Category
                </label>
                <select
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  disabled={isSubmitting}
                >
                  {categories.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  ref={messageRef}
                  placeholder="Tell us more about your inquiry..."
                  rows={6}
                  disabled={isSubmitting}
                />
                <div className="character-hint">
                  Be as detailed as possible so we can help you better
                </div>
              </div>

              <div className="form-actions">
                <button 
                  type="submit" 
                  className={`btn primary large submit-btn ${isSubmitting ? 'loading' : ''}`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner"></span>
                      Sending...
                    </>
                  ) : (
                    <>
                      <span className="icon">✈️</span>
                      Send Message
                    </>
                  )}
                </button>
                
                {status && (
                  <div className={`form-status ${status.type === "error" ? "error" : "success"}`}>
                    <span className="status-icon">
                      {status.type === "error" ? "⚠️" : "✅"}
                    </span>
                    {status.text}
                  </div>
                )}
              </div>
            </form>

            <div className="form-footer">
              <p className="privacy-note">
                By submitting this form, you agree to our{" "}
                <a href="/privacy">privacy policy</a>. We respect your data and will never share it with third parties.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="faq-section">
        <div className="faq-header">
          <h2>Frequently Asked Questions</h2>
          <p>Quick answers to common questions</p>
        </div>
        
        <div className="faq-grid">
          <div className="faq-card">
            <h4>How do I sync my tasks across devices?</h4>
            <p>Currently, Tidy uses local storage. We're working on cloud sync functionality that will be available in the next update.</p>
          </div>
          
          <div className="faq-card">
            <h4>Can I export my data?</h4>
            <p>Yes! You can export all your tasks as JSON from the Settings page. Import functionality is coming soon.</p>
          </div>
          
          <div className="faq-card">
            <h4>Is Tidy free to use?</h4>
            <p>Yes, Tidy is completely free and open source. We believe in making productivity tools accessible to everyone.</p>
          </div>
          
          <div className="faq-card">
            <h4>Do you offer team features?</h4>
            <p>Team collaboration features are on our roadmap. Sign up for our newsletter to get updates on new features.</p>
          </div>
        </div>
      </div>
    </section>
  );
}