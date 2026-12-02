'use client';

import { useEffect, useRef, useState } from 'react';
import { site, photos } from '../site.config';

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
const photo = (file) => (file ? `${base}/photos/${file}` : '');
const ext = { target: '_blank', rel: 'noopener noreferrer' };
const initials = site.name.split(' ').map((w) => w[0]).join('');

// Credit link with UTM tags, so portfolio analytics can tell visits came from this site.
const builtByLink = (() => {
  const b = site.builtBy;
  if (!b?.url) return '';
  try {
    const u = new URL(b.url);
    u.searchParams.set('utm_source', b.ref || 'client-site');
    u.searchParams.set('utm_medium', 'footer_credit');
    u.searchParams.set('utm_campaign', 'built_by');
    return u.toString();
  } catch {
    return b.url;
  }
})();

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
);
const Phone = () => <Icon d={<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />} />;
const Chat = () => <Icon d={<path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.2A8.5 8.5 0 1 1 20 11.5z" />} />;
const Pin = () => <Icon d={<><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>} />;
const Mail = () => <Icon d={<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>} />;
const Insta = () => <Icon d={<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" /></>} />;
const Cap = () => <Icon d={<><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c3 2 9 2 12 0v-5" /></>} />;
const Leaf = () => <Icon d={<><path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15" /><path d="M5 19 13 11" /></>} />;

function Portrait({ file, alt, label, className = '' }) {
  if (file) return <img className={className} src={photo(file)} alt={alt} />;
  return (
    <div className={`ph ${className}`} role="img" aria-label={`${label} (photo coming soon)`}>
      <span className="ini">{initials}</span>
      <small>{label}</small>
    </div>
  );
}

export default function Site() {
  const [note, setNote] = useState('');
  const timer = useRef();
  const [out, setOut] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', mode: 'In person', time: 'Evening', who: 'For myself', message: '' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }),
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal:not(.in)').forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  const toast = (msg) => {
    setNote(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNote(''), 3500);
  };

  // Contact links work as soon as the value is filled in site.config.js.
  const waText = 'Hi Suhas, I found your website and would like to ask about a session.';
  const links = {
    call: site.phone ? `tel:${site.phone.replace(/\s/g, '')}` : '',
    wa: site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(waText)}` : '',
    mail: site.email ? `mailto:${site.email}` : '',
    insta: site.instagram ? `https://instagram.com/${site.instagram}` : '',
    map: site.mapsQuery ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}` : '',
  };
  const go = (key, what) => (e) => {
    if (links[key]) return;
    e.preventDefault();
    toast(`Preview: the ${what} will be added soon.`);
  };

  const onBook = (e) => {
    e.preventDefault();
    const msg = [
      `Session enquiry for ${site.name}`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `${form.who} · ${form.mode} · prefers ${form.time.toLowerCase()}`,
      form.message ? `Note: ${form.message}` : '',
    ].filter(Boolean).join('\n');
    if (site.whatsapp) {
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
      setOut('');
    } else {
      setOut(msg);
    }
  };

  const hasQuals = site.qualifications.length > 0;
  const hasReviews = site.reviews.length > 0;

  return (
    <>
      {site.previewBanner && <div className="preview">{site.previewBanner}</div>}

      <nav>
        <div className="wrap">
          <a href="#top" className="brand">{site.name}<small>{site.title}</small></a>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#help">How I help</a></li>
            <li><a href="#qualifications">Qualifications</a></li>
            <li><a href="#reviews">Reviews</a></li>
          </ul>
          <a className="btn btn-sage" href="#book">Book a session</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="wrap">
          <div className="hero-text">
            <p className="eyebrow">{site.hero.eyebrow}</p>
            <h1>{site.hero.title}</h1>
            <p className="lead">{site.hero.lead}</p>
            <div className="cta">
              <a className="btn btn-sage" href="#book">Book a session</a>
              <a className="btn btn-line" href={links.wa || '#'} onClick={go('wa', 'WhatsApp number')} {...(links.wa ? ext : {})}><Chat /> WhatsApp</a>
            </div>
            <p className="who"><b>{site.name}</b> · {site.title}{site.place ? ` · ${site.place}` : ''}</p>
          </div>
          <div className="hero-pic">
            <Portrait file={photos.portrait} alt={`${site.name}, ${site.title}`} label="Photo of Suhas" />
          </div>
        </div>
      </header>

      <section className="info" aria-label="Session details">
        <div className="wrap grid">
          {site.info.map((i) => <div className="cell" key={i.label}><small>{i.label}</small><p>{i.value}</p></div>)}
        </div>
      </section>

      <section id="about">
        <div className="wrap about">
          <figure className="pic reveal">
            <Portrait file={photos.work} alt={site.about.workCaption} label="Consultation photo" />
            <figcaption>{site.about.workCaption}</figcaption>
          </figure>
          <div className="reveal">
            <p className="tag">{site.about.tag}</p>
            <h2>{site.about.title}</h2>
            {site.about.text.map((t) => <p className="sub" key={t}>{t}</p>)}
            <div className="feats">
              {site.about.approach.map((f) => <div key={f.title}><h3>{f.title}</h3><p>{f.text}</p></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="soft" id="help">
        <div className="wrap center">
          <p className="tag">How I can help</p>
          <h2>Areas I work with</h2>
          <p className="sub">Not sure if your concern fits? Send a message anyway and we can talk it through.</p>
          <div className="spec">
            {site.specialities.map((s) => (
              <article className="sp reveal" key={s.title}>
                <span className="ico"><Leaf /></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="qualifications">
        <div className="wrap quals">
          <div>
            <p className="tag">Qualifications</p>
            <h2>Training & registration</h2>
            <p className="sub">Formal training in psychology, and ongoing supervision and learning.</p>
          </div>
          <ul className="qlist">
            {hasQuals
              ? site.qualifications.map((q) => (
                <li key={q.title}><span className="ico"><Cap /></span><div><b>{q.title}</b><span>{[q.where, q.year].filter(Boolean).join(' · ')}</span></div></li>
              ))
              : site.qualificationPlaceholders.map((q) => (
                <li className="placeholder" key={q}><span className="ico"><Cap /></span><div><b>{q}</b><span>Institution · Year (to be added)</span></div></li>
              ))}
          </ul>
        </div>
      </section>

      <section className="soft">
        <div className="wrap center">
          <p className="tag">Getting started</p>
          <h2>What happens when you reach out</h2>
          <ol className="steps">
            {site.steps.map((s, i) => (
              <li className="reveal" key={s.title}><span className="n">{i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></li>
            ))}
          </ol>
          <p className="note">Fees: {site.fees || 'shared on your first call'}.</p>
        </div>
      </section>

      <section id="reviews">
        <div className="wrap center">
          <p className="tag">Reviews</p>
          <h2>What clients say</h2>
          <p className="sub">Shared with permission. Names are kept private.</p>
          <div className="reviews">
            {hasReviews
              ? site.reviews.map((r) => (
                <figure className="review" key={r.text}>
                  <blockquote>“{r.text}”</blockquote>
                  <figcaption>{r.by}{r.source ? <span> · {r.source}</span> : null}</figcaption>
                </figure>
              ))
              : [0, 1, 2].map((i) => (
                <figure className="review placeholder" key={i}>
                  <blockquote>A real client review appears here, shared with their consent.</blockquote>
                  <figcaption>Initials · Google review</figcaption>
                </figure>
              ))}
          </div>
        </div>
      </section>

      <section className="dark" id="book">
        <div className="wrap cols">
          <div>
            <p className="tag">Book or enquire</p>
            <h2>Take the first step</h2>
            <p className="sub">Leave your name and number and I will get back to you, usually within a day. You don’t need to explain anything here.</p>
            <div className="direct">
              <a className="btn btn-ghost" href={links.call || '#'} onClick={go('call', 'phone number')}><Phone /> Call</a>
              <a className="btn btn-ghost" href={links.wa || '#'} onClick={go('wa', 'WhatsApp number')} {...(links.wa ? ext : {})}><Chat /> WhatsApp</a>
              <a className="btn btn-ghost" href={links.mail || '#'} onClick={go('mail', 'email address')}><Mail /> Email</a>
            </div>
            <p className="crisis">{site.crisis.text}</p>
          </div>
          <form onSubmit={onBook}>
            <label>Name<input required autoComplete="name" value={form.name} onChange={set('name')} /></label>
            <label>Phone / WhatsApp<input type="tel" required autoComplete="tel" value={form.phone} onChange={set('phone')} /></label>
            <label>Session
              <select value={form.mode} onChange={set('mode')}>
                {['In person', 'Online', 'Not sure yet'].map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
            <label>Best time to call
              <select value={form.time} onChange={set('time')}>
                {['Morning', 'Afternoon', 'Evening'].map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
            <label className="full">This is
              <select value={form.who} onChange={set('who')}>
                {['For myself', 'For a family member', 'A lawyer / organisation enquiry'].map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
            <label className="full">Message (optional)<textarea placeholder="Anything you’d like me to know before we speak. Keep it short; we can talk about the rest privately." value={form.message} onChange={set('message')} /></label>
            <div className="full">
              <button className="btn btn-sage" type="submit" style={{ width: '100%', justifyContent: 'center' }}><Chat /> Send on WhatsApp</button>
              <small className="priv">Your message goes only to {site.name.split(' ')[0]}. Nothing is stored on this website.</small>
              {out && (
                <div className="out">
                  {out}
                  <small>Preview: once the WhatsApp number is added, this button opens WhatsApp with this message ready to send.</small>
                </div>
              )}
            </div>
          </form>
        </div>
      </section>

      <section id="visit">
        <div className="wrap visit">
          <div>
            <p className="tag">Where</p>
            <h2>{site.address ? 'Visit the clinic' : 'In person & online'}</h2>
            <p><b>Address</b>{site.address || 'Clinic address to be added. Online sessions are available anywhere in India.'}</p>
            <p><b>Hours</b>{site.info.find((i) => i.label === 'Hours')?.value}</p>
            <div className="links">
              <a className="btn btn-sage" href={links.map || '#'} onClick={go('map', 'clinic location')} {...(links.map ? ext : {})}><Pin /> Directions</a>
              <a className="btn btn-line" href={links.insta || '#'} onClick={go('insta', 'Instagram page')} {...(links.insta ? ext : {})}><Insta /> Instagram</a>
            </div>
          </div>
          {site.mapsQuery
            ? <div className="mapwrap"><iframe title="Clinic location" loading="lazy" src={`https://maps.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&z=15&output=embed`} /></div>
            : <div className="mapwrap empty"><Pin /><span>Map appears here once the clinic address is added.</span></div>}
        </div>
      </section>

      <footer>
        <div className="fname">{site.name}</div>
        <p>{site.title}{site.place ? ` · ${site.place}` : ''}</p>
        <p className="help">
          In an emergency call{' '}
          {site.crisis.numbers.map((n, i) => (
            <span key={n.tel}>{i > 0 && ' or '}<a href={`tel:${n.tel}`}>{n.label}</a></span>
          ))}.
        </p>
        <small>© {new Date().getFullYear()} {site.name}</small>
        {site.builtBy?.name && (
          <p className="credit">
            Website by{' '}
            {builtByLink
              ? <a href={builtByLink} target="_blank" rel="noopener">{site.builtBy.name}</a>
              : site.builtBy.name}
          </p>
        )}
      </footer>

      <div className="mbar">
        <a href={links.call || '#'} onClick={go('call', 'phone number')}><Phone /> Call</a>
        <a href={links.wa || '#'} onClick={go('wa', 'WhatsApp number')} {...(links.wa ? ext : {})}><Chat /> WhatsApp</a>
        <a href="#book"><Leaf /> Book</a>
      </div>

      <div className={`toast ${note ? 'on' : ''}`} role="status">{note}</div>
    </>
  );
}
