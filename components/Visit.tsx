import { trucks } from "@/data/site";
import BrandImage from "./BrandImage";
import Photo from "./Photo";
import { OrderButton } from "./OrderModal";

export default function Visit() {
  return (
    <section className="visit" id="visit">
      <div className="wrap visit-grid">
        <div className="rv">
          <p className="mono">Come hungry</p>
          <h2 style={{ marginTop: 14 }}>
            Find the
            <br />
            <span className="script">blue trucks</span>
          </h2>
          <BrandImage className="wave ink" src="/img/brand/Wave1.svg" width={408} height={30} />
          <div className="ctas">
            <OrderButton />
            <a href="#catering" className="btn btn-paper">
              Catering
            </a>
          </div>
        </div>
        <div className="rv">
          <div className="visit-photo" style={{ marginTop: 0 }}>
            <Photo
              src="/img/12.jpg"
              alt="The Babadi Sushi truck with a Brazilian Style Sushi sign and pink bougainvillea"
              fill
              sizes="(max-width: 980px) 92vw, 46vw"
            />
          </div>
        </div>
      </div>
      <div className="wrap visit-locs rv">
        {trucks.map((t) => (
          <div key={t.id} className="loc">
            <BrandImage className="loc-plum" src={t.plumeria.src} width={t.plumeria.width} height={t.plumeria.height} />
            <p className="mono">{t.label}</p>
            <h3>{t.name}</h3>
            <p>{t.address}</p>
            <p className="hrs">
              <b>{t.hoursDays}</b> · {t.hoursTime}
            </p>
            <div className="loc-map">
              <iframe
                src={t.mapEmbed}
                title={`Map: Babadi Sushi ${t.name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="loc-links">
              <a href={t.directions} target="_blank" rel="noopener">
                Directions ↗
              </a>
              <a href={`tel:${t.tel}`}>{t.phone}</a>
              <a href={t.orderUrl} target="_blank" rel="noopener">
                Order ahead ↗
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
