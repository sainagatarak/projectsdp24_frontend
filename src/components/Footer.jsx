import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <div className="footer-logo">
                            <span className="brand-icon">🧭</span>
                            <span className="brand-text">Career<span className="text-gradient">Path</span></span>
                        </div>
                        <p className="footer-tagline">
                            Empowering students to make informed career decisions through expert guidance and mentorship.
                        </p>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-heading">Platform</h4>
                        <ul className="footer-links">
                            <li>Explore Careers</li>
                            <li>Find Counselors</li>
                            <li>Resources</li>
                            <li>Schedule Session</li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-heading">Company</h4>
                        <ul className="footer-links">
                            <li>About Us</li>
                            <li>Blog</li>
                            <li>Careers</li>
                            <li>Contact</li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-heading">Legal</h4>
                        <ul className="footer-links">
                            <li>Privacy Policy</li>
                            <li>Terms of Service</li>
                            <li>Cookie Policy</li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 CareerPath. All rights reserved.</p>
                    <p>Made with ❤️ for students everywhere.</p>
                </div>
            </div>
        </footer>
    );
}
