"use client";

import { useState } from "react";
import { menuTabs, type Group, type MenuTab } from "@/data/menu";
import BrandImage from "./BrandImage";
import Photo from "./Photo";

function GroupBlock({ g }: { g: Group }) {
  return (
    <div className="grp">
      <h5 className="mono">{g.title}</h5>
      {g.sub && <p className="sub">{g.sub}</p>}
      {g.dishes.map((d) => (
        <div key={d.name} className={`dish${d.thumb ? " has-th" : ""}`}>
          {d.thumb && <Photo className="th" src={d.thumb} alt={d.name} width={58} height={58} sizes="58px" />}
          <div>
            <h4>
              {d.name}
              {d.veggie && <span className="tag-s v">Veggie</span>}
            </h4>
            {d.desc && <p>{d.desc}</p>}
          </div>
          <span className="price">{d.price}</span>
        </div>
      ))}
    </div>
  );
}

function Panel({ tab, show }: { tab: MenuTab; show: boolean }) {
  return (
    <div className={`menu-panel${show ? " show" : ""}`} id={`tab-${tab.id}`} role="tabpanel">
      <div className="feat">
        {tab.featured.map((f) => (
          <figure key={f.name} className="fcard">
            <div className="fimg">
              <Photo src={f.img} alt={f.name} fill sizes="(max-width: 720px) 46vw, 22vw" />
            </div>
            <figcaption>
              <b>{f.name}</b>
              <span className="mono">{f.note}</span>
              <i>{f.price}</i>
            </figcaption>
          </figure>
        ))}
      </div>
      {tab.groups?.map((g) => <GroupBlock key={g.title} g={g} />)}
      {tab.columns?.map((col, i) => (
        <div key={i}>
          {col.map((g) => (
            <GroupBlock key={g.title} g={g} />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function Menu() {
  const [active, setActive] = useState<MenuTab["id"]>("hot");

  return (
    <section className="menu wrap" id="menu">
      <BrandImage className="lei" src="/img/brand/Lei1.svg" width={89} height={591} />
      <div className="sec-head rv">
        <div>
          <h2>
            The <span className="script">menu</span>
          </h2>
          <BrandImage className="wave" src="/img/brand/Wave1.svg" width={408} height={30} />
        </div>
        <p>
          Appetizers, uramaki, nigiri, temaki and our famous fried sushi rolls. Every roll is named after a place we
          love.
        </p>
      </div>

      <div className="posters rv" role="tablist">
        {menuTabs.map((t) => (
          <button
            key={t.id}
            className={`poster ${t.theme}${active === t.id ? " active" : ""}`}
            role="tab"
            aria-selected={active === t.id}
            aria-controls={`tab-${t.id}`}
            onClick={() => setActive(t.id)}
          >
            <div className="p-top mono">
              <span>{t.number}</span>
              <span>{t.kicker}</span>
            </div>
            <h3>
              {t.title[0]}
              <br />
              {t.title[1]}
            </h3>
            <div className="p-img">
              <Photo
                src={t.poster.src}
                alt={t.poster.alt}
                fill
                sizes="(max-width: 720px) 92vw, 30vw"
                style={t.poster.position ? { objectPosition: t.poster.position } : undefined}
              />
            </div>
            <div className="p-foot mono">
              <span>{t.from}</span>
              <span className="p-cta">
                <i className="see">See menu ↓</i>
                <i className="on">Viewing ✓</i>
              </span>
            </div>
          </button>
        ))}
      </div>

      <div className="menu-list">
        {menuTabs.map((t) => (
          <Panel key={t.id} tab={t} show={active === t.id} />
        ))}
      </div>
      <p className="menu-note mono">
        Prices from our Haleiwa online menu · 3% surcharge on card payments · menu may vary by truck
      </p>
    </section>
  );
}
