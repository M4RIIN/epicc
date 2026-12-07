import type { CSSProperties } from 'react';
import { Artwork } from './artwork';
import { offers } from '../../content/offers';

const detailReferenceWidth = 1500;

const togglesPerRow = 2;

const offerRows = Array.from(
  { length: offers.length / togglesPerRow },
  (_, row) => offers.slice(row * togglesPerRow, (row + 1) * togglesPerRow),
);

type OfferDetail = (typeof offers)[number]['detail'];

function ServiceDetail({
  slug,
  name,
  description,
  detail,
}: {
  slug: string;
  name: string;
  description: string;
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
      <p className="vitrine-service-description">{description}</p>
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
      <div className="vitrine-service-picker">
        {offers.map(({ slug, lettering }) => (
          <Artwork
            key={slug}
            className="vitrine-service-backdrop"
            file={`expertise-${lettering.file}.webp`}
            width={lettering.width}
            height={lettering.height}
            alt=""
          />
        ))}
        <div className="vitrine-service-toggles">
          {offerRows.map((row, rowIndex) => (
            <div className="vitrine-service-toggles-row" key={rowIndex}>
              {row.map(({ slug, name }) => (
                <button
                  key={slug}
                  type="button"
                  className="vitrine-service-toggle"
                  aria-expanded="false"
                  aria-controls={`expertise-${slug}`}
                  aria-label={`Détail : ${name}`}
                >
                  {name}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      {offers.map(({ slug, name, description, detail }) => (
        <ServiceDetail
          key={slug}
          slug={slug}
          name={name}
          description={description}
          detail={detail}
        />
      ))}
    </section>
  );
}
