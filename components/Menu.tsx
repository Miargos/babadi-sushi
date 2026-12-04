"use client";

import { useState } from "react";
import { menuTabs, type Group, type MenuTab } from "@/data/menu";

function GroupBlock({ g }: { g: Group }) {
  return (
    <div className="grp">
      <h5 className="mono">{g.title}</h5>
      {g.sub && <p className="sub">{g.sub}</p>}
      {g.dishes.map((d) => (
        <div key={d.name} className={`dish${d.thumb ? " has-th" : ""}`}>
          {d.thumb && <img className="th" src={d.thumb} alt={d.name} loading="lazy" />}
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
            <img src={f.img} alt={f.name} loading="lazy" />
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
      <img className="lei" src="/img/brand/Lei1.svg" alt="" aria-hidden="true" />
      <div className="sec-head rv">
        <div>
          <h2>
            The <span className="script">menu</span>
          </h2>
          <img className="wave" src="/img/brand/Wave1.svg" alt="" aria-hidden="true" />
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
              <img src={t.poster.src} alt={t.poster.alt} style={t.poster.position ? { objectPosition: t.poster.position } : undefined} />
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
