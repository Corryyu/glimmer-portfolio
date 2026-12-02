import { Link } from "react-router-dom";
import { site, footerLinks } from "@/config/site";

export function Footer() {
  const { contact } = site;
  return (
    <footer className="site-footer">
      <div className="container-site">
        <div className="footer-main">
          <div className="footer-identity">
            <div className="footer-brand-row">
              <span className="site-brand-mark" aria-hidden="true" />
              <p className="footer-name">{site.fullName}</p>
              <span className="footer-role-pill">{site.role}</span>
            </div>
            <div className="footer-contact-links">
              {contact.email && <a className="site-text-link" href={`mailto:${contact.email}`}>{contact.email}</a>}
              {contact.linkedin && <a className="site-text-link" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
              {contact.github && <a className="site-text-link" href={contact.github} target="_blank" rel="noreferrer">GitHub</a>}
            </div>
          </div>
          <nav className="footer-nav" aria-label="页脚导航">
            {footerLinks.map((link) => (
              <Link key={link.to} to={link.to} className="footer-nav-link">{link.label}</Link>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <p className="footer-note">© {new Date().getFullYear()} {site.fullName} · 个人作品集与微光 Glimmer 产品演示，不提供医疗或心理诊断服务。</p>
        </div>
      </div>
    </footer>
  );
}
