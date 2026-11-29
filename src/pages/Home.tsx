import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import FeaturedProjects from '../components/FeaturedProjects';
import About from '../components/About';
import Timeline from '../components/Timeline';
import Awards from '../components/Awards';
import Skills from '../components/Skills';
import Contact from '../components/Contact';
import { scrollToId } from '../utils/format';

export default function Home() {
    const location = useLocation();

    useEffect(() => {
        const id = (location.state as { scrollTo?: string } | null)?.scrollTo;
        if (!id) return;
        const timer = window.setTimeout(() => scrollToId(id), 0);
        return () => window.clearTimeout(timer);
    }, [location]);

    return (
        <>
            <Hero />
            <FeaturedProjects />
            <About />
            <Timeline />
            <Awards />
            <Skills />
            <Contact />
        </>
    );
}
