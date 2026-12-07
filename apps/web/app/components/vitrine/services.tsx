import type { CSSProperties } from 'react';
import { Artwork } from './artwork';
import { offers } from '../../content/offers';

const detailReferenceWidth = 1500;

type OfferDetail = (typeof offers)[number]['detail'];

function ServiceDetail({
  slug,
  name,
  detail,
}: {
  slug: string;
  name: string;
  detail: OfferDetail;
}) {
  return (
    <div
      className="vitrine-service-detail"
      id={`expertise-${slug}`}
      role="region"
      aria-label={name}
      hidden
    >
      <div className="vitrine-service-detail-lettering">
        {detail.lettering.map(({ file, width, height }) => (
          <Artwork
            key={file}
            file={`detail-${file}.png`}
            width={width}
            height={height}
            sizes="62vw"
            style={
              {
                '--lettering-width': `${(width / detailReferenceWidth) * 100}%`,
              } as CSSProperties
            }
          />
        ))}
      </div>
      <div className="vitrine-service-detail-panel">
        {'heading' in detail && <h3>{detail.heading}</h3>}
        <ul>
          {detail.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section
      className="vitrine-services"
      id="prestations"
      aria-labelledby="services-title"
    >
      <h2 id="services-title">Les expertises</h2>
      <dl>
        {offers.map(({ slug, name, description, lettering, specialties }) => (
          <div className="vitrine-service" key={slug} data-offer={slug}>
            <dt
              style={
                {
                  '--lettering-width': `${lettering.width / 19.2}cqw`,
                } as CSSProperties
              }
            >
              <span className="vitrine-service-name vitrine-sr-only">
                {name}
              </span>
              <Artwork
                className="vitrine-service-lettering"
                file={`expertise-${lettering.file}.webp`}
                width={lettering.width}
                height={lettering.height}
              />
            </dt>
            <dd className="vitrine-service-description">{description}</dd>
            <dd className="vitrine-service-specialties">
              <button
                type="button"
                className="vitrine-service-toggle"
                aria-expanded="false"
                aria-controls={`expertise-${slug}`}
                aria-label={`Détail : ${name}`}
              >
                {specialties.map((specialty) => (
                  <span key={specialty}>{specialty}</span>
                ))}
              </button>
            </dd>
          </div>
        ))}
      </dl>
      {offers.map(({ slug, name, detail }) => (
        <ServiceDetail key={slug} slug={slug} name={name} detail={detail} />
      ))}
    </section>
  );
}
