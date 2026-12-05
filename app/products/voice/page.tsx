import Image from 'next/image';
import Link from 'next/link';
import { example, headline, proofs } from './copy';
import './voice-intro.css';

export const metadata = { title: 'Voice', description: headline };

export default function Page() {
  return <div className="corporate-home voice-intro">
    <section className="voice-hero">
      <div className="cd-frame voice-layout">
        <div>
          <div className="voice-identity">
            <Image src="/corporate-home/voice_small.png" width={56} height={56} alt="" />
            <p className="cd-eyebrow">EZHaru Voice</p>
          </div>
          <h1>{headline}</h1>
          <p className="cd-intro">Record an interview, a dealer visit, or a property showing. With desktop processing set up, EZHaru Voice can draft notes under the headings you use for that kind of conversation.</p>
          <div className="cd-actions">
            <Link className="cd-button" href="/contact/">Talk about your workflow</Link>
            <Link className="cd-button cd-secondary" href="#how-it-works">See how it works</Link>
          </div>
        </div>
        <figure className="voice-example">
          <figcaption><span className="cd-eyebrow">Illustrative output</span><strong>Fictional hiring interview</strong></figcaption>
          <dl>{example.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </figure>
      </div>
    </section>
    <section id="how-it-works" className="cd-frame voice-proofs">
      <h2>From conversation to review</h2>
      <div className="voice-proof-grid">{proofs.map(({ title, detail }) => <article key={title}><h3>{title}</h3><p>{detail}</p></article>)}</div>
      <nav aria-label="Voice resources" className="voice-resources">
        <Link href="/products/voice/privacy/">Privacy Policy</Link>
        <Link href="/products/voice/delete-account/">Account deletion</Link>
      </nav>
    </section>
  </div>;
}
