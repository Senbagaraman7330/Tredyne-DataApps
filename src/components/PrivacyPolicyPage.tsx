import {
    FileText,
    Fingerprint,
    LockKeyhole,
    Mail,
    MousePointer2,
    ShieldCheck,
    Smartphone,
    WalletCards,
} from "lucide-react";

const effectiveDate = "November 10, 2026";

export function PrivacyPolicyPage() {
    return (
        <main className="flex-grow bg-slate-50 text-left">
            <section className="relative overflow-hidden border-b border-white/10 bg-slate-950 pt-24 pb-12 text-white md:pt-28 md:pb-14">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-[#0a1128] to-slate-950" />
                <div className="absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl" />
                <div className="absolute -right-20 top-0 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />
                <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-6">
                    <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-blue-300">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Legal &amp; Privacy Documentation
                    </span>
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Privacy Policy</h1>
                    <nav aria-label="Breadcrumb" className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
                        <span>Zero Technology</span>
                        <span aria-hidden="true">/</span>
                        <span className="text-blue-400">Privacy Policy</span>
                    </nav>
                </div>
            </section>

            <section className="px-4 py-10 sm:px-6 sm:py-12">
                <div className="mx-auto max-w-3xl">
                    <div className="mb-5 flex flex-col gap-4 rounded-xl border border-slate-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
                        <div>
                            <span className="mb-2 inline-flex rounded bg-blue-50 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-blue-600">
                                Application Privacy
                            </span>
                            <h2 className="text-sm font-bold text-slate-900">WaterSort Mobile Application</h2>
                            <p className="mt-1 text-[11px] text-slate-500">Available on the Google Play Store</p>
                        </div>
                        <div className="text-xs leading-5 text-slate-600 sm:text-right">
                            <p><span className="font-medium text-slate-800">Effective Date:</span> {effectiveDate}</p>
                            <p><span className="font-medium text-slate-800">Last Updated:</span> {effectiveDate}</p>
                        </div>
                    </div>

                    <article className="rounded-2xl border border-slate-100 bg-white px-5 py-6 shadow-lg shadow-slate-900/5 sm:px-8 sm:py-8">
                        <p className="mb-6 border-b border-slate-100 pb-5 text-xs leading-6 text-slate-600">
                            This Privacy Policy describes how <strong className="font-semibold text-slate-800">Tredyne Software Pvt Ltd</strong> handles information in connection with the mobile application/Game <a className="font-semibold text-blue-600 hover:underline" href="https://play.google.com/store">WaterSort</a> available on the Google Play Store.
                        </p>

                        <section className="border-b border-slate-100 py-5 first:pt-0">
                            <PolicyHeading number="1" title="Overview and Data We Do Not Collect" />
                            <p className="mb-4 text-xs leading-5 text-slate-600">
                                <strong className="font-semibold text-slate-800">WaterSort</strong> is an offline puzzle game designed for your enjoyment. We respect your privacy:
                            </p>
                            <div className="grid gap-2 sm:grid-cols-3">
                                <InfoCard icon={Fingerprint}>
                                    We do not require you to register, log in, or create an account.
                                </InfoCard>
                                <InfoCard icon={LockKeyhole}>
                                    We do not operate our own backend servers to collect, store, or transmit your personal information (such as name, phone number, address, or email).
                                </InfoCard>
                                <InfoCard icon={WalletCards}>
                                    We do not offer in-app purchases, and we do not collect or process any credit card or financial information.
                                </InfoCard>
                            </div>
                        </section>

                        <section className="border-b border-slate-100 py-5">
                            <PolicyHeading number="2" title="Third-Party Services & Advertising (Google AdMob)" />
                            <p className="mb-3 text-xs leading-5 text-slate-600">
                                Although we do not collect personal data directly, the Application integrates third-party services to deliver advertisements that support the ongoing maintenance and development of the game.
                            </p>
                            <p className="mb-3 text-xs leading-5 text-slate-600">
                                Specifically, we use <strong className="font-semibold text-slate-800">Google AdMob</strong> (provided by Google Inc.) to display ads. Google AdMob may automatically collect and process certain device-level information to deliver, personalize, and measure advertisements, including:
                            </p>
                            <div className="grid gap-2 sm:grid-cols-2">
                                <DetailCard title="Device Identifiers">
                                    Advertising ID (e.g., Google Advertising ID - GAID), IP address, and unique device tokens.
                                </DetailCard>
                                <DetailCard title="Device & Network Data">
                                    Device model, operating system version, network carrier, and general hardware configuration.
                                </DetailCard>
                                <DetailCard title="Ad Interaction Data">
                                    Information regarding ad impressions, clicks, video views, and app usage diagnostics.
                                </DetailCard>
                                <DetailCard title="Coarse Location Data">
                                    Approximate location derived from your IP address.
                                </DetailCard>
                            </div>
                            <div className="mt-2 rounded-lg border border-blue-100 bg-blue-50/80 p-3">
                                <p className="mb-2 text-[11px] leading-5 text-slate-600">
                                    To learn more about how Google processes information and how to manage your privacy settings with Google, please consult their policies:
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    <PolicyLink href="https://policies.google.com/privacy">Google Privacy Policy</PolicyLink>
                                    <PolicyLink href="https://policies.google.com/technologies/ads">
                                        How Google uses information from sites or apps that use their services
                                    </PolicyLink>
                                </div>
                            </div>
                        </section>

                        <section className="border-b border-slate-100 py-5">
                            <PolicyHeading number="3" title="How to Opt-Out of Personalized Advertising" />
                            <p className="mb-3 text-xs leading-5 text-slate-600">
                                You can adjust your mobile device settings to control or opt out of personalized (targeted) ads:
                            </p>
                            <div className="flex gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-blue-100 text-blue-600">
                                    <Smartphone className="h-4 w-4" />
                                </span>
                                <div className="text-xs leading-5 text-slate-600">
                                    <p className="font-semibold text-slate-800">On Android:</p>
                                    <p>
                                        Open your device <strong>Settings &gt; Google &gt; Ads</strong> (or <strong>Privacy &gt; Ads</strong>), and select <code className="rounded border border-slate-200 bg-white px-1 py-0.5 text-[10px]">&quot;Delete advertising ID&quot;</code> or enable <code className="rounded border border-slate-200 bg-white px-1 py-0.5 text-[10px]">&quot;Opt out of Ads Personalization&quot;</code> (depending on your Android version).
                                    </p>
                                </div>
                            </div>
                            <p className="mt-2 rounded-lg border border-amber-100 bg-amber-50/70 px-3 py-2 text-[11px] italic leading-5 text-slate-600">
                                <strong className="font-semibold not-italic text-slate-800">Note:</strong> Opting out does not reduce the number of ads shown, but ads will be generic rather than tailored to your interests.
                            </p>
                        </section>

                        <section className="border-b border-slate-100 py-5">
                            <PolicyHeading number="4" title="Children’s Privacy (COPPA & Google Families Policy)" />
                            <p className="text-xs leading-5 text-slate-600">
                                The Application is intended for a general audience. We do not knowingly collect personal identifiable information from children under the age of 13 (or the applicable age in your jurisdiction). If you are a parent or guardian and believe that your child has provided personal information to third-party ad networks through our game, please contact us immediately so we can take appropriate steps.
                            </p>
                        </section>

                        <section className="border-b border-slate-100 py-5">
                            <PolicyHeading number="5" title="Security of Information" />
                            <p className="text-xs leading-5 text-slate-600">
                                We do not store your personal information on any server. Any data gathered by third-party ad networks (such as Google AdMob) is protected using industry-standard security measures implemented by those respective providers.
                            </p>
                        </section>

                        <section className="border-b border-slate-100 py-5">
                            <PolicyHeading number="6" title="Changes to This Privacy Policy" />
                            <p className="text-xs leading-5 text-slate-600">
                                We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated &quot;Last Updated&quot; date. We encourage you to review this page periodically to stay informed about our privacy practices.
                            </p>
                        </section>

                        <section className="pt-5">
                            <PolicyHeading number="7" title="Contact Us" />
                            <p className="mb-3 text-xs leading-5 text-slate-600">
                                If you have any questions, suggestions, or concerns regarding this Privacy Policy, please contact us at:
                            </p>
                            <div className="grid gap-2 sm:grid-cols-2">
                                <ContactCard icon={Mail} label="Email Support">
                                    <a className="font-semibold text-blue-600 hover:underline" href="mailto:info@tredyne.com">info@tredyne.com</a>
                                </ContactCard>
                                <ContactCard icon={FileText} label="Developer Entity">
                                    Tredyne Software Pvt Ltd
                                </ContactCard>
                            </div>
                        </section>
                    </article>
                </div>
            </section>
        </main>
    );
}

function PolicyHeading({ number, title }: { number: string; title: string }) {
    return (
        <h2 className="mb-3 flex items-center gap-2 text-sm font-bold leading-5 text-slate-900">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-50 text-[11px] font-bold text-blue-600">
                {number}
            </span>
            {title}
        </h2>
    );
}

function InfoCard({ icon: Icon, children }: { icon: typeof ShieldCheck; children: string }) {
    return (
        <div className="rounded-lg border border-blue-50 bg-blue-50/60 p-3">
            <span className="mb-2 flex h-6 w-6 items-center justify-center rounded-md bg-blue-600 text-white">
                <Icon className="h-3.5 w-3.5" />
            </span>
            <p className="text-[10px] leading-[1.45] text-slate-700">{children}</p>
        </div>
    );
}

function DetailCard({ title, children }: { title: string; children: string }) {
    return (
        <div className="rounded-lg border border-slate-200 bg-white p-2.5">
            <h3 className="mb-1 text-[10px] font-bold text-slate-800">{title}</h3>
            <p className="text-[10px] leading-[1.4] text-slate-600">{children}</p>
        </div>
    );
}

function PolicyLink({ href, children }: { href: string; children: string }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-white px-2 py-1 text-[10px] font-semibold text-blue-600 hover:bg-blue-100"
        >
            {children}
            <MousePointer2 aria-hidden="true" className="h-3 w-3" />
        </a>
    );
}

function ContactCard({
    icon: Icon,
    label,
    children,
}: {
    icon: typeof Mail;
    label: string;
    children: React.ReactNode;
}) {
    return (
        <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-blue-100 text-blue-600">
                <Icon className="h-4 w-4" />
            </span>
            <div className="min-w-0">
                <p className="text-[9px] font-semibold uppercase tracking-wide text-slate-500">{label}</p>
                <p className="text-[11px] leading-4 text-slate-800">{children}</p>
            </div>
        </div>
    );
}
