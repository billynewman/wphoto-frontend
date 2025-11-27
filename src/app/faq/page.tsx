import { Container } from "@/components/ui/Container";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'FAQ | wphoto',
    description: 'Frequently asked questions about wphoto photography services and portfolio',
};

const faqs = [
    {
        question: "What photography services do you offer?",
        answer: "We specialize in portrait, landscape, and event photography. Our portfolio showcases a wide range of professional work across multiple genres."
    },
    {
        question: "How can I book a photography session?",
        answer: "You can contact us through the contact form on our website or reach out directly via email. We'll discuss your needs, schedule, and pricing."
    },
    {
        question: "Do you offer digital image delivery?",
        answer: "Yes, all photography sessions include high-resolution digital images delivered via a secure online gallery within 2-3 weeks after your session."
    },
    {
        question: "What equipment do you use?",
        answer: "We use professional-grade cameras and lenses, including full-frame DSLRs and mirrorless cameras, along with professional lighting equipment for studio and on-location shoots."
    },
    {
        question: "Can I purchase prints of your work?",
        answer: "Yes, prints are available for purchase. We offer various sizes and framing options. Contact us for our current print pricing and options."
    },
    {
        question: "Do you travel for photography assignments?",
        answer: "Absolutely! We're available for travel assignments. Travel fees may apply depending on the location. Let's discuss your specific needs."
    },
    {
        question: "How long have you been in photography?",
        answer: "We have over 10 years of professional photography experience, working with clients ranging from individuals to corporate brands."
    },
    {
        question: "Do you edit all photos?",
        answer: "Yes, all delivered images are professionally edited. This includes color correction, exposure adjustments, and retouching as needed."
    },
];

export default function FAQPage() {
    return (
        <main className="min-h-screen bg-[#1a1b26] py-12">
            <Container>
                {/* Page Header */}
                <header className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-[#c0caf5] mb-4">
                        Frequently Asked Questions
                    </h1>
                    <p className="text-[#9aa5ce] text-lg">
                        Everything you need to know about my photography services
                    </p>
                </header>

                {/* FAQ Grid */}
                <div className="grid gap-6 md:grid-cols-2 mb-16">
                    {faqs.map((faq, index) => (
                        <article
                            key={index}
                            className="bg-[#24283b] border border-[#414868] p-8 rounded-lg hover:border-[#565f89] transition-colors"
                        >
                            <h2 className="text-lg font-bold text-[#c0caf5] mb-3">
                                {faq.question}
                            </h2>
                            <p className="text-[#9aa5ce] leading-relaxed">
                                {faq.answer}
                            </p>
                        </article>
                    ))}
                </div>

                {/* Contact CTA */}
                <div className="max-w-2xl mx-auto p-8 bg-[#24283b] border border-[#7aa2f7] rounded-lg text-center">
                    <h2 className="text-2xl font-bold mb-3 text-[#c0caf5]">Still have questions?</h2>
                    <p className="text-[#9aa5ce] mb-6">
                        Feel free to reach out directly — I&apos;m happy to help
                    </p>
                    <a
                        href="mailto:contact@wphoto.co"
                        className="inline-block px-8 py-4 bg-[#7aa2f7] text-white font-medium rounded-lg hover:bg-[#89b4f8] transition-all"
                    >
                        Get in Touch
                    </a>
                </div>
            </Container>
        </main>
    );
}
