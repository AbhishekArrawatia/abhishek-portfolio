import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionHeading
          label="Contact"
          title="Let's Connect"
          subtitle="Open to opportunities, collaborations, and interesting projects"
        />

        <div className="contact__grid">
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <a href={`mailto:${personalInfo.email}`} className="contact__item glass-card">
              <Mail size={22} />
              <div>
                <span className="contact__label">Email</span>
                <span className="contact__value">{personalInfo.email}</span>
              </div>
            </a>
            <a href={`tel:${personalInfo.phone}`} className="contact__item glass-card">
              <Phone size={22} />
              <div>
                <span className="contact__label">Phone</span>
                <span className="contact__value">{personalInfo.phone}</span>
              </div>
            </a>
            <div className="contact__item glass-card">
              <MapPin size={22} />
              <div>
                <span className="contact__label">Location</span>
                <span className="contact__value">{personalInfo.location}</span>
              </div>
            </div>
          </motion.div>

          <motion.form
            className="contact__form glass-card"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input id="name" type="text" placeholder="Your name" />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" placeholder="your@email.com" />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows={4} placeholder="Your message..." />
            </div>
            <button type="submit" className="btn btn--primary btn--full">
              <Send size={18} />
              Send Message
            </button>
            <p className="contact__form-note">
              Form is a UI placeholder — wire it to your preferred email service or API.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
