import { Opening } from '../components/vitrine/opening';
import { Services } from '../components/vitrine/services';
import { Biography } from '../components/vitrine/biography';
import { Discovery } from '../components/vitrine/discovery';
import { Manifesto } from '../components/vitrine/manifesto';
import { Projects } from '../components/vitrine/projects';
import { Contact } from '../components/vitrine/contact';
import { Footer } from '../components/vitrine/footer';

export default function Home({
  email,
  basePath,
  films,
  legalNoticeUrl,
}: {
  email: string | null;
  basePath: string;
  films: {
    signature: string | undefined;
    signatureMobile: string | undefined;
    portrait: string | undefined;
  };
  legalNoticeUrl: string | undefined;
}) {
  return (
    <div className="vitrine">
      <main id="contenu" className="vitrine-content">
        <h1 className="vitrine-sr-only">
          EPICC — Chloé Catala, communication et identité visuelle à Toulouse
        </h1>
        <Opening film={films.signature} mobileFilm={films.signatureMobile} />
        <Biography />
        <Discovery film={films.portrait} />
        <Manifesto />
        <Services />
        <Projects basePath={basePath} />
        <Contact email={email} />
      </main>
      <Footer legalNoticeUrl={legalNoticeUrl} />
    </div>
  );
}
