import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Flame,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Music2,
  Phone,
  UsersRound,
  Waves,
  X,
} from "lucide-react";

const people = [
  {
    initials: "PB",
    name: "Pintér Balázs",
    role: "Az Őserdő megálmodója és üzemeltetője",
    copy: "Programszervező és masszőr. A hely működtetésével és közösségi programjainak szervezésével foglalkozik.",
  },
  {
    initials: "LB",
    name: "Ládonyi Bori",
    role: "Edző, jógaoktató és táncos",
    copy: "A BoriART Online Mozgás Stúdió létrehozója. Női mozgásprogramjaiban a hastáncot, a jógát és a bodyART-ot kapcsolja össze.",
    url: "https://boriart.hu/",
  },
  {
    initials: "VZ",
    name: "Viczián Zoltán",
    role: "Jógamentor",
    copy: "A Légzésre Hangolt Jóga és a Lelkes Jógázók Közösségének vezetője. Kurzusokat, mentorprogramokat, jóganapokat és táborokat tart.",
    url: "https://viczianzoltan.hu/",
  },
];

const work = [
  "Kemence renoválása",
  "Kaszálás és tereprendezés",
  "Tűzifa rendezése, vágása és hasogatása",
  "A komposzt környezetének rendbetétele",
  "A terület fa burkolatainak renoválása",
  "Nyárikonyha és konyha rendbetétele",
  "Tó körüli ösvény kialakítása",
  "A sziget és a stég rendezése",
  "Zuhanyzó és dézsa tisztítása",
  "Palántaültetés",
];

const programTypes = [
  "Tánc- és jógatábor",
  "Napforduló- és napéjegyenlőség-ünnepek",
  "Meditáció és jóga",
  "Izzasztókunyhó",
  "Hangfürdő és handpankoncert",
  "Salsa, hastánc, szabad tánc, táncház és blues dance",
  "Éneklés és dobolás",
  "Kakaószertartás",
  "DJ-k és élő zene",
  "Tűz körüli közösségi programok",
  "Éjszakai túra",
  "Séta a cseszneki várhoz",
  "Kaláka és önkéntes hétvége",
];

const faq = [
  ["Lehet az Őserdőben program nélkül sátrazni?", "Nem. Sátrazni az Őserdő programjaihoz kapcsolódva lehet."],
  ["Van zuhanyzó és WC?", "Kinti zuhanyzók és komposztvécék rendelkezésre állnak."],
  ["Lehet ételt készíteni?", "Közösségi konyha van, a programokon együtt főzünk."],
  ["Lehet gyerekekkel érkezni?", "Igen, egy kicsi játszótér is várja őket."],
  ["Lehet kutyát hozni?", "Igen, ha tiszteletben tartja Bandit és a hely többi lakóját."],
  ["Mit vigyek magammal?", "Mindazt, amire a természetben és az adott programon szükséged van."],
  ["Mi történik a szeméttel?", "Kérünk, hogy vidd haza magaddal."],
];

function Logo() {
  return (
    <a className="brand" href="#top" aria-label="Őserdő Központ – főoldal">
      <span className="brand-mark"><Leaf size={22} strokeWidth={1.7} /></span>
      <span><strong>ŐSERDŐ</strong><small>KÖZPONT</small></span>
    </a>
  );
}

export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <div className="header-inner">
          <Logo />
          <input className="nav-toggle" type="checkbox" id="nav-toggle" />
          <label className="nav-icon" htmlFor="nav-toggle" aria-label="Menü">
            <Menu className="menu-open" /><X className="menu-close" />
          </label>
          <nav className="main-nav" aria-label="Fő navigáció">
            <a href="#a-hely">A hely</a><a href="#programok">Programok</a><a href="#kalaka">Kaláka</a><a href="#rolunk">Rólunk</a><a href="#kapcsolat">Kapcsolat</a>
            <a className="button button-small" href="#programok">Aktuális programok</a>
          </nav>
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="eyebrow light">ŐSERDŐ · JÓGA · TÁNC · RENDEZVÉNYHELYSZÍN · ŐSERŐ</p>
          <h1 id="hero-title">Őserdő Központ Csesznek</h1>
          <p className="hero-lead">Rendezvényhelyszín csodás erdei környezetben</p>
          <div className="button-row">
            <a className="button" href="#programok">Aktuális programok <ArrowDown size={17} /></a>
            <a className="button button-ghost" href="#feliratkozas">Iratkozz fel hírlevelünkre</a>
          </div>
        </div>
        <div className="hero-location"><MapPin size={17} /> Bakonyszentkirály · Csesznek</div>
      </section>

      <section className="intro section" id="a-hely">
        <div className="section-inner intro-grid">
          <div><p className="eyebrow">AZ ŐSERDŐ</p><h2>Töltődj egy csodás erdei környezetben</h2></div>
          <div className="intro-copy">
            <p className="large-copy">Az Őserdő Központ egy természetközeli találkozóhely Bakonyszentkirály és Csesznek határán.</p>
            <p>Olyan embereknek ad teret, akik szeretnének kiszakadni a hétköznapokból, kapcsolódni a természethez és egymáshoz, közösen alkotni, dolgozni, mozogni, zenélni vagy egyszerűen jelen lenni.</p>
            <p>A hely különböző táboroknak, közösségi hétvégéknek, kalákáknak, táncos és jógás programoknak, szertartásoknak és elvonulásoknak ad otthont.</p>
          </div>
        </div>
        <div className="ticker"><div>{["Táborok","Közösségi hétvégék","Kalákák","Tánc és jóga","Szertartások","Elvonulások"].map((x) => <span key={x}><Leaf size={15} /> {x}</span>)}</div></div>
      </section>

      <section className="people section" id="rolunk">
        <div className="section-inner">
          <div className="section-heading"><div><p className="eyebrow">RÓLUNK</p><h2>Akik alakítják és élettel töltik meg az Őserdőt</h2></div><p>Az Őserdő Központot Pintér Balázs, Ládonyi Bori és Viczián Zoltán alakítják és töltik meg élettel.</p></div>
          <div className="cards three people-cards">
            {people.map((person) => (
              <article className="person-card" key={person.name}>
                <div className="portrait-slot"><span>{person.initials}</span><small>Portré érkezik</small></div>
                <p className="person-role">{person.role}</p><h3>{person.name}</h3><p>{person.copy}</p>
                {person.url && <a className="text-link" href={person.url} target="_blank" rel="noreferrer">Saját oldal <ArrowUpRight size={15} /></a>}
              </article>
            ))}
          </div>
          <div className="story-note"><strong>A történet folytatódik.</strong><span>Hogyan kezdődött? Mit jelent az „Őserdő” név? Mi a hely hosszú távú célja?</span></div>
        </div>
      </section>

      <section className="programs section" id="programok">
        <div className="section-inner">
          <div className="section-heading inverse"><div><p className="eyebrow light">PROGRAMOK</p><h2>Programok, amelyek összehoznak</h2></div><p>Az Őserdőben a természet, a mozgás, a zene és a közösségi jelenlét találkozik.</p></div>
          <div className="events-grid">
            <article className="program-card">
              <div className="program-image dance-event" role="img" aria-label="Legyen Tánc Nyárzáró eseményképe" />
              <div className="program-copy"><p className="event-date">2026. szeptember 5. 09:00 – szeptember 6. 15:00</p><h3>Legyen Tánc Nyárzáró</h3><p>Kétnapos nyárzáró táncos találkozó az Őserdőben, Balázs Pintér szervezésében.</p><a className="button dark" href="https://www.facebook.com/events/%C5%91serd%C5%91-k%C3%B6zpont/legyen-t%C3%A1nc-ny%C3%A1rz%C3%A1r%C3%B3/1397262395922097/" target="_blank" rel="noreferrer">Facebook-esemény <ArrowUpRight size={17} /></a></div>
            </article>
            <article className="program-card">
              <div className="program-image aequinoctium-event" role="img" aria-label="Aequinoctium 2026 eseményképe" />
              <div className="program-copy"><p className="event-date">2026. szeptember 18–20.</p><h3>Aequinoctium 2026</h3><p>A kilencedik alkalommal megrendezett minifesztivál ismét Cseszneken, az Őserdő Központban kap otthont.</p><a className="button dark" href="https://www.facebook.com/events/%C5%91serd%C5%91-k%C3%B6zpont/aequinoctium-2026/1320891280240132/" target="_blank" rel="noreferrer">Facebook-esemény <ArrowUpRight size={17} /></a></div>
            </article>
          </div>
          <div className="program-types"><span><Waves /> Jóga és meditáció</span><span><Music2 /> Tánc és élő zene</span><span><Flame /> Tűz körüli alkalmak</span><span><UsersRound /> Táborok és közösség</span></div>
        </div>
      </section>

      <section className="volunteer section" id="kalaka">
        <div className="section-inner volunteer-grid">
          <div className="volunteer-visual" role="img" aria-label="Az Őserdő kemencéjének tüze" />
          <div><p className="eyebrow light">KALÁKA ÉS ÖNKÉNTESSÉG</p><h2>Tegyél hozzá a helyhez</h2><p className="large-copy">Az Őserdő nemcsak programhelyszín, hanem közösen gondozott és folyamatosan alakuló tér.</p><p>A kalákák során a résztvevők együtt dolgoznak a terület és a közösségi infrastruktúra fejlesztésén, majd közös étkezéssel, zenével és tábortűzzel zárják a napot.</p><div className="work-list">{work.map((x) => <span key={x}><Check size={15} />{x}</span>)}</div><div className="contact-inline"><a href="mailto:szeretettel@oserdo.com"><Mail size={17} /> szeretettel@oserdo.com</a><a href="tel:+36204241201"><Phone size={17} /> +36 20 424 1201</a></div></div>
        </div>
      </section>

      <section className="host section">
        <div className="section-inner host-grid">
          <div><p className="eyebrow">SAJÁT PROGRAM</p><h2>Szervezz programot az Őserdőben</h2><p className="large-copy">Olyan programgazdák, közösségek és alkotók jelentkezését várjuk, akiknek fontos a természet tisztelete, a közösségi működés és a hely szellemisége.</p><p>Az Őserdő helyszínt adhat táboroknak, workshopoknak, jóga- és mozgásprogramoknak, zenei és kulturális eseményeknek, közösségi hétvégéknek és kisebb elvonulásoknak.</p><a className="button dark" href="#kapcsolat">Írj nekünk <ArrowDown size={16} /></a></div>
          <div className="type-list">{programTypes.map((x) => <span key={x}>{x}</span>)}</div>
        </div>
      </section>

      <section className="gallery section">
        <div className="section-inner"><div className="section-heading"><div><p className="eyebrow">GALÉRIA</p><h2>Lassulj le. Nézz körül.</h2></div><p>A hely, a közösség, a programok, a kalákák és az évszakok.</p></div><div className="gallery-grid"><figure className="photo photo-pond"><figcaption>A hely</figcaption></figure><figure className="photo photo-hammock"><figcaption>Évszakok</figcaption></figure><figure className="photo photo-shelter"><figcaption>Közösség</figcaption></figure><figure className="photo photo-yoga"><figcaption>Programok</figcaption></figure></div></div>
      </section>

      <section className="visit section" id="megkozelites">
        <div className="section-inner visit-grid">
          <div><p className="eyebrow light">MEGKÖZELÍTÉS</p><h2>Őserdő Központ</h2><p className="large-copy">8430 Bakonyszentkirály, Kossuth utca</p><p>A hely Bakonyszentkirály és Csesznek határán található, az Aranyos-patak túloldalán. Csesznek vége előtt jobbra, illetve Bakonyszentkirály vége előtt balra kell letérni; egy tábla jelzi az utat.</p><div className="coordinate"><MapPin /> 47.359944, 17.894329</div><a className="button light-button" href="https://maps.app.goo.gl/QzdBdx1Fo3CZNgJ58" target="_blank" rel="noreferrer">Megnyitás Google Mapsen <ArrowUpRight size={17} /></a></div>
          <img src="/images/Sign-Logo(1).jpeg" alt="Az Őserdő Központ útjelző táblája" />
        </div>
      </section>

      <section className="faq section">
        <div className="section-inner faq-grid"><div><p className="eyebrow">FONTOS TUDNIVALÓK</p><h2>Mielőtt elindulsz</h2></div><div>{faq.map(([q,a],i) => <details key={q} open={i===0}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></div>
      </section>

      <section className="contact section" id="kapcsolat">
        <div className="section-inner contact-grid">
          <div><p className="eyebrow light">KAPCSOLAT</p><h2>Kapcsolódj az Őserdőhöz</h2><p>Akár résztvevőként, önkéntesként vagy programgazdaként érkeznél, írj nekünk!</p><a className="contact-email" href="mailto:szeretettel@oserdo.com">szeretettel@oserdo.com</a><p className="phone"><Phone size={17} /> +36 20 424 1201</p></div>
          <form className="contact-form" action="mailto:szeretettel@oserdo.com" method="post" encType="text/plain">
            <label>Név<input name="nev" required /></label><label>E-mail<input type="email" name="email" required /></label><label>Telefonszám – opcionális<input type="tel" name="telefon" /></label>
            <label>Miért írsz?<select name="tema" defaultValue="program"><option value="program">Programra jelentkezem</option><option value="sator">Sátrazás</option><option value="onkentes">Önkéntesség</option><option value="sajat-program">Saját programot szerveznék</option><option value="egyeb">Egyéb</option></select></label>
            <label>Üzenet<textarea name="uzenet" rows={5} required /></label><label className="consent"><input type="checkbox" required /> Hozzájárulok adataim kezeléséhez.</label><button className="button" type="submit">Üzenet küldése <ArrowUpRight size={17} /></button>
          </form>
        </div>
      </section>

      <section className="newsletter section" id="feliratkozas"><div className="section-inner newsletter-inner"><div><p className="eyebrow">HÍRLEVÉL</p><h2>Maradj kapcsolatban az Őserdővel</h2></div><a className="button dark" href="mailto:szeretettel@oserdo.com?subject=Hírlevél-feliratkozás">Feliratkozom <Mail size={17} /></a></div></section>

      <footer><div className="footer-inner"><Logo /><div><a href="https://www.facebook.com/oserdo/" target="_blank" rel="noreferrer">Facebook</a><a href="mailto:szeretettel@oserdo.com">szeretettel@oserdo.com</a><a href="tel:+36204241201">+36 20 424 1201</a><span>@oserdo</span></div><a href="#top">Vissza az elejére ↑</a></div></footer>
    </main>
  );
}
