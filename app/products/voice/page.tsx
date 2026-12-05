import Image from 'next/image';
import Link from 'next/link';
import { example, headline, introduction, proofs, reportExample, subheadline } from './copy';
import './voice-intro.css';

export const metadata = { title: 'Voice', description: introduction };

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
          <p className="voice-subheadline">{subheadline}</p>
          <p className="cd-intro">{introduction} Set up desktop processing for structured drafts.</p>
          <div className="cd-actions">
            <Link className="cd-button" href="/contact/">Talk about your workflow</Link>
            <Link className="cd-button cd-secondary" href="#in-practice">See it in practice</Link>
          </div>
        </div>
        <figure className="voice-example voice-prompt">
          <figcaption className="cd-eyebrow">Example prompt for your AI</figcaption>
          <blockquote>“{reportExample.prompt}”</blockquote>
        </figure>
      </div>
    </section>
    <section id="in-practice" className="cd-frame voice-proofs">
      <h2>Start the report with this week’s field notes.</h2>
      <p className="voice-context">{reportExample.context}</p>
    </section>
    <section id="how-it-works" className="cd-frame voice-proofs voice-workflow">
      <h2>From the conversation to your next task</h2>
      <div className="voice-proof-grid">{proofs.map(({ title, detail }) => <article key={title}><h3>{title}</h3><p>{detail}</p></article>)}</div>
      <details className="voice-template">
        <summary>See a sample draft in a category’s format</summary>
        <figure className="voice-example">
          <figcaption><span className="cd-eyebrow">Illustrative output</span><strong>Fictional hiring interview</strong></figcaption>
          <dl>{example.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </figure>
      </details>
      <nav aria-label="Voice resources" className="voice-resources">
        <Link href="/products/voice/privacy/">Privacy Policy</Link>
        <Link href="/products/voice/delete-account/">Account deletion</Link>
      </nav>
    </section>
  </div>;
}
