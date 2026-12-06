import type { CSSProperties } from 'react';
import { Artwork } from './artwork';
import { offers } from '../../content/offers';

const tooltipReferenceWidth = 1500;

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
  const popoverId = `expertise-${slug}`;
  return (
    <div className="vitrine-service-detail">
      <button
        type="button"
        className="vitrine-service-toggle"
        popoverTarget={popoverId}
      >
        <span className="vitrine-sr-only">Détail : {name}</span>
      </button>
      <div
        className="vitrine-service-tooltip"
        id={popoverId}
        popover="auto"
        aria-label={name}
        onClick={(event) => event.currentTarget.hidePopover()}
      >
        <div className="vitrine-service-tooltip-lettering">
          {detail.lettering.map(({ file, width, height }) => (
            <Artwork
              key={file}
              file={`detail-${file}.png`}
              width={width}
              height={height}
              sizes="40vw"
              style={
                {
                  '--lettering-width': `${(width / tooltipReferenceWidth) * 100}%`,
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
        {offers.map(
          ({ slug, name, description, lettering, specialties, detail }) => (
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
                <ul aria-label="Spécialités">
                  {specialties.map((specialty) => (
                    <li key={specialty}>{specialty}</li>
                  ))}
                </ul>
              </dd>
              <ServiceDetail slug={slug} name={name} detail={detail} />
            </div>
          ),
        )}
      </dl>
    </section>
  );
}
