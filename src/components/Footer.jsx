import { RESUME_URL } from "../utils/publicUrl";

const contactInfo = [
    { icon: "📧", label: "Email", value: "savishnukumar@gmail.com", href: "mailto:savishnukumar@gmail.com" },
    { icon: "📞", label: "Phone", value: "+91 70921 34220", href: "tel:+917092134220" },
    { icon: "📍", label: "Location", value: "Madurai, Tamil Nadu, India", href: null },
    { icon: "✅", label: "Availability", value: "Immediate Joiner", href: null },
    { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/savishnukumar", href: "https://linkedin.com/in/savishnukumar" },
    { icon: "🐙", label: "GitHub", value: "github.com/VishnuKumarSA", href: "https://github.com/VishnuKumarSA" },
];

function ContactItem({ icon, label, value, href }) {
    const content = (
        <div className="flex items-center gap-3 bg-white/5 rounded-2xl px-4 py-3">
            <span className="w-9 h-9 rounded-lg bg-blue-600/20 flex items-center justify-center" aria-hidden="true">
                {icon}
            </span>
            <div>
                <p className="text-xs text-gray-400">{label}</p>
                <p className="text-sm font-medium">{value}</p>
            </div>
        </div>
    );

    return href ? (
        <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
            {content}
        </a>
    ) : (
        content
    );
}

export default function Footer() {
    return (
        <footer id="contact" className="bg-[#0B1220] text-white">
            <div className="max-w-7xl mx-auto px-6 md:px-8 py-14 md:py-16">
                <div className="grid md:grid-cols-[1.2fr_2fr] gap-10 items-start">

                    <div>
                        <span className="text-3xl">🚀</span>
                        <h3 className="text-xl md:text-2xl font-bold mt-4">
                            Let's build something amazing together
                        </h3>
                        <p className="text-gray-400 mt-3 text-sm leading-6">
                            I'm open to new opportunities in backend and full-stack
                            development, and available to join immediately.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                        {contactInfo.map((item) => (
                            <ContactItem key={item.label} {...item} />
                        ))}

                        <a
                            href={RESUME_URL}
                            download
                            className="sm:col-span-2 text-center bg-blue-600 hover:bg-blue-700
                px-6 py-3 rounded-xl font-medium transition-colors"
                        >
                            Download Resume ⬇
                        </a>
                    </div>

                </div>

                <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row
          justify-between items-center gap-3 text-sm text-gray-400">
                    <p>© {new Date().getFullYear()} Vishnu Kumar. All rights reserved.</p>
                    <p>Made with ❤️ using React</p>
                </div>
            </div>
        </footer>
    );
}