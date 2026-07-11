export default function PrivacyPolicy() {
    return (
        <div className="min-h-screen">
            <div className="max-w-3xl mx-auto px-4 py-16 flex flex-col gap-8">

                <div className="inline-block px-8 py-4 bg-[#ff90e8] border-[3px] border-black shadow-[6px_6px_0_0_#000000] brutal-hover transform -rotate-1">
                    <h1 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter text-black">
                        Privacy Policy
                    </h1>
                </div>

                <p className="font-bold uppercase tracking-widest text-xs opacity-50">
                    Last updated: April 12, 2026
                </p>

                {[
                    {
                        title: "1. Information We Collect",
                        content: "We collect your Google account information (name, email) and access your Google Calendar and Gmail to provide event management features.",
                    },
                    {
                        title: "2. How We Use Your Information",
                        content: "We use your information solely to provide the VenuePilot AI service — managing and organizing your events intelligently.",
                    },
                    {
                        title: "3. Data Storage",
                        content: "We do not permanently store your Gmail or Calendar data. Data is only accessed in real-time to provide the service.",
                    },
                    {
                        title: "4. Third Party Services",
                        content: "We use Google OAuth for authentication. Your use is also subject to Google's Privacy Policy.",
                    },
                    {
                        title: "5. Contact",
                        content: "For any questions, contact us.",
                    },
                ].map((section) => (
                    <div
                        key={section.title}
                        className="border-[3px] border-black shadow-[6px_6px_0_0_#000000] p-6 bg-white dark:bg-black brutal-hover hover:shadow-[10px_10px_0_0_#000000] transform transition-transform"
                    >
                        <h2 className="text-xl font-black italic uppercase tracking-tight mb-3 text-black dark:text-white">
                            {section.title}
                        </h2>
                        <p className="text-black dark:text-white opacity-80 font-medium">
                            {section.content}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}