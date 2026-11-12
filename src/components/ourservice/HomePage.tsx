import { Hero } from "../Hero";
import { ServicesMarquee } from "../ServicesMarquee";
import { AboutTabs } from "../AboutTabs";
import { ServicesGrid } from "../ServicesGrid";
import { Counters } from "../Counters";
import { Technologies } from "../Technologies";
import { Testimonials } from "../Testimonials";
import { IndustryExpertise } from "../IndustryExpertise";
import { Partners } from "../Partners";

export function HomePage() {
    return (
        <main className="flex-grow pt-24">

            <Hero />
            <ServicesMarquee />
            <AboutTabs />
            <ServicesGrid />
            <Counters />
            <Technologies />
            <Testimonials />
            <IndustryExpertise />
            <Partners />
        </main>
    );
}
