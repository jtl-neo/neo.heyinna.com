import { HashRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Announcements from './components/Announcements';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetail from './pages/ProjectDetail';
import { profile } from './data/profile';

function DocumentTitle() {
    const { pathname } = useLocation();

    useEffect(() => {
        if (pathname.startsWith('/projects/')) return;
        const description = document.querySelector('meta[name="description"]');
        if (pathname === '/projects') {
            document.title = '全部作品 — 林敬棠 Neo Lin';
            description?.setAttribute('content', '林敬棠 Neo Lin 的技術專案與作品。');
            return;
        }
        document.title = '林敬棠 Neo Lin — 互動工程師';
        description?.setAttribute('content', profile.metaDescription);
    }, [pathname]);

    return null;
}

function NotFound() {
    return (
        <div className="page-intro">
            <div className="wrap">
                <h1>找不到這個頁面</h1>
                <p className="deck">
                    <Link to="/">回到首頁</Link>
                </p>
            </div>
        </div>
    );
}

function Shell() {
    const location = useLocation();

    return (
        <>
            <div className="scroll-progress" aria-hidden="true" />
            <a
                className="skip"
                href="#content"
                onClick={(event) => {
                    event.preventDefault();
                    document.getElementById('content')?.focus();
                }}
            >
                跳至主要內容
            </a>
            <ScrollToTop />
            <DocumentTitle />
            <Announcements />
            <Navbar />
            <main id="content" tabIndex={-1}>
                <div key={location.pathname} className="page-enter">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/projects" element={<ProjectsPage />} />
                        <Route path="/projects/:id" element={<ProjectDetail />} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </div>
            </main>
            <Footer />
        </>
    );
}

export default function App() {
    return (
        <HashRouter>
            <Shell />
        </HashRouter>
    );
}
