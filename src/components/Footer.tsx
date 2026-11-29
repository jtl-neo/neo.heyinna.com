import { profile } from '../data/profile';

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="wrap">
                <p className="footer-mark" aria-hidden="true">{profile.name.zh}</p>
                <p className="footer-en" lang="en" aria-hidden="true">{profile.name.en}</p>
                <div className="footer-row">
                    <p>
                        © {new Date().getFullYear()} {profile.name.zh}{' '}
                        <span lang="en">{profile.name.en}</span>
                    </p>
                    <p>
                        <a href={`mailto:${profile.email}`}>{profile.email}</a>
                    </p>
                </div>
            </div>
        </footer>
    );
}
