import { Twitter, Instagram, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

function SocialSidebar() {
    return (
        <div className="social-sidebar">
            <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                title="Twitter"
            >
                <Twitter className="w-5 h-5" />
            </a>
            <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                title="Instagram"
            >
                <Instagram className="w-5 h-5" />
            </a>
            <a
                href={CONTACT_INFO.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                title="LINE"
            >
                <MessageCircle className="w-5 h-5" />
            </a>
            <a
                href={`tel:${CONTACT_INFO.phone}`}
                className="social-icon"
                title="電話"
            >
                <Phone className="w-5 h-5" />
            </a>
        </div>
    );
}

export default SocialSidebar;
