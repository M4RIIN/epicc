import { Artwork } from './artwork';
import { VitrineFilm } from './film';

const web3FormsEndpoint = 'https://api.web3forms.com/submit';
const web3FormsAccessKey = 'f94cbe2e-6201-430c-976e-d3d2048deb85';

type ContactFieldProps = {
  name: string;
  label: string;
  type?: 'text' | 'email';
  autoComplete: string;
  maxLength: number;
};

function ContactField({
  name,
  label,
  type = 'text',
  autoComplete,
  maxLength,
}: ContactFieldProps) {
  const id = `contact-${name}`;
  return (
    <div className="vitrine-contact-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required
        maxLength={maxLength}
      />
    </div>
  );
}

export function Contact({ film }: { film: string }) {
  return (
    <section
      className="vitrine-contact"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="vitrine-contact-frame">
        <VitrineFilm
          className="vitrine-contact-film"
          source={film}
          file="contact-film-affiche.webp"
          width={1920}
          height={1080}
          alt="Chloé arrive à vélo devant un restaurant, puis l’adresse contact@epiccommunication.fr s’affiche."
        />
        <header className="vitrine-contact-heading">
          <h2 id="contact-title">Contact</h2>
          <Artwork
            className="vitrine-contact-invitation"
            file="IllustrationSansTitre611.png"
            width={170}
            height={45}
            sizes="(max-width: 900px) 45vw, 170px"
            alt="On en discute ?"
          />
        </header>
        <form
          className="vitrine-contact-form"
          action={web3FormsEndpoint}
          method="post"
          aria-describedby="contact-help"
        >
          <input type="hidden" name="access_key" value={web3FormsAccessKey} />
          <input
            type="hidden"
            name="subject"
            value="Nouvelle demande depuis le site EPICC"
          />
          <input type="hidden" name="from_name" value="Site EPICC" />
          <input
            type="checkbox"
            name="botcheck"
            hidden
            tabIndex={-1}
            autoComplete="off"
          />
          <ContactField
            name="email"
            label="E-mail"
            type="email"
            autoComplete="email"
            maxLength={254}
          />
          <ContactField
            name="nom"
            label="Nom"
            autoComplete="family-name"
            maxLength={100}
          />
          <ContactField
            name="prenom"
            label="Prénom"
            autoComplete="given-name"
            maxLength={100}
          />
          <div className="vitrine-contact-field">
            <label htmlFor="contact-demande">Demande</label>
            <textarea
              id="contact-demande"
              name="demande"
              required
              maxLength={5000}
              rows={3}
            />
          </div>
          <div className="vitrine-contact-send">
            <p id="contact-help">Tous les champs sont obligatoires.</p>
            <button type="submit">
              Envoyer ma demande <span aria-hidden="true">↗</span>
            </button>
          </div>
          <p className="vitrine-contact-status" role="status" />
        </form>
      </div>
    </section>
  );
}
