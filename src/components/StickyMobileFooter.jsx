import { Phone, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

function StickyMobileFooter() {
    return (
        <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-dark border-t border-copper/20">
            <div className="flex">
                <a
                    href={`tel:${CONTACT_INFO.phone}`}
                    className="flex-1 flex items-center justify-center gap-2 py-4 bg-copper text-primary font-medium transition-all duration-300 active:scale-95"
                >
                    <Phone className="w-5 h-5" />
                    電話預約
                </a>
                <a
                    href={CONTACT_INFO.lineUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-4 bg-charcoal text-copper border-l border-copper/20 font-medium transition-all duration-300 active:scale-95"
                >
                    <MessageCircle className="w-5 h-5" />
                    LINE 預約
                </a>
            </div>
        </div>
    );
}

export default StickyMobileFooter;
