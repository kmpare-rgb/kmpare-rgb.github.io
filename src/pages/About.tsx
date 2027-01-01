import {ContactForm} from '../components/ContactForm';
import {profile} from '../content/profile';
import {AutoCarousel} from '../components/AutoCarousel';
import {ProjectImage} from '../components/ProjectCard';
export function About(){return <div className="about-page page-content"><h1 className="container">About Me</h1><AutoCarousel label="Personal photos" kind="photos" items={profile.photos.map(p=><div className="photo-card" key={p.src}><ProjectImage image={p}/></div>)}/><section className="about-writing container"><h2>Kalen Pare</h2>{profile.aboutParagraphs.map(p=><p key={p}>{p}</p>)}{profile.aboutPlaceholders.map(p=><p className="placeholder about-placeholder" key={p}>{p}</p>)}</section><section className="contact-section container"><h2>Contact</h2><p><a href={`mailto:${profile.email}`}>{profile.email}</a></p><ContactForm/></section></div>}
