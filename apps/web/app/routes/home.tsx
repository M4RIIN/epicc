import { Opening } from '../components/vitrine/opening';
import { Services } from '../components/vitrine/services';
import { Biography } from '../components/vitrine/biography';
import { Manifesto } from '../components/vitrine/manifesto';
import { Projects } from '../components/vitrine/projects';
import { Contact } from '../components/vitrine/contact';
import { Instagram } from '../components/vitrine/instagram';
import { Footer } from '../components/vitrine/footer';
import type { InstagramPublication } from '../content/instagram';
import type { SocialLinks } from '../content/social';

export default function Home({
  basePath,
  films,
  legalNoticeUrl,
  socialLinks,
  contactFilm,
  instagramPublications,
}: {
  basePath: string;
  films: {
    signature: string | undefined;
    signatureMobile: string | undefined;
    portrait: string | undefined;
  };
  legalNoticeUrl: string | undefined;
  socialLinks: SocialLinks;
  contactFilm: string;
  instagramPublications: InstagramPublication[];
}) {
  return (
    <div className="vitrine">
      <main id="contenu" className="vitrine-content">
        <h1 className="vitrine-sr-only">
          EPICC — Chloé Catala, communication et identité visuelle à Toulouse
        </h1>
        <Opening film={films.signature} mobileFilm={films.signatureMobile} />
        <Manifesto />
        <Biography />
        <Services />
        <Projects basePath={basePath} />
        <Contact film={contactFilm} />
        <Instagram publications={instagramPublications} />
      </main>
      <Footer legalNoticeUrl={legalNoticeUrl} socialLinks={socialLinks} />
    </div>
  );
}
