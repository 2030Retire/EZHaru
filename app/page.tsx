import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import './corporate-home.css';

export const metadata: Metadata = {
  description: 'EZHaru helps small businesses improve everyday work with practical consulting and focused software.',
};

const products = [
  ['Voice', 'voice', 'Turn conversations into material you can revisit.'],
  ['Expense', 'expense', 'Give every expense a clear path to review.'],
  ['Invoice', 'invoice', 'See what was billed and what still needs follow-up.'],
  ['Class', 'class', 'Manage members, classes, attendance, and rank promotions for martial arts schools and other class-based businesses.'],
  ['PBC', 'pbc', 'Request, collect, and review supporting documents from clients.'],
  ['Flow', 'flow', 'Route electronic approvals and automate routine workflow steps.'],
] as const;

const steps = ['Understand the work', 'Define the process', 'Build and validate', 'Put it to work'];
const assets = '/corporate-home';

function ReviewLink() {
  return <Link href="/contact/" className="cd-button">Request a Review</Link>;
}

function Photo({ name, alt, width, height, hero = false }: {
  name: string; alt: string; width: number; height: number; hero?: boolean;
}) {
  return <img
    className={hero ? 'cd-hero-photo' : 'cd-editorial-photo'}
    src={`${assets}/${name}-960.webp`}
    srcSet={[640, 960, 1440].map(w => `${assets}/${name}-${w}.webp ${w}w`).join(', ')}
    sizes={hero ? '(max-width: 759px) calc(100vw - 40px), 1040px' : '(max-width: 759px) calc(100vw - 40px), (max-width: 1264px) 49vw, 574px'}
    width={width} height={height} alt={alt}
    loading={hero ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : undefined}
  />;
}

export default function HomePage() {
  return <>
    <section className="cd-hero">
      <div className="cd-frame cd-hero-grid">
        <div className="cd-hero-copy">
          <p className="cd-eyebrow">Consulting &amp; business software</p>
          <h1>Making every workday <em>easier.</em></h1>
          <p className="cd-intro">Improve how work moves through your business. EZHaru helps small teams define processes, connect systems, and manage everyday work.</p>
          <div className="cd-actions">
            <ReviewLink />
            <Link className="cd-button cd-secondary" href="#products">Explore Products</Link>
          </div>
        </div>
        <Photo name="hero-office" alt="Sunlit workspace with a laptop and notebook" width={1440} height={810} hero />
      </div>
    </section>

    <section className="cd-frame cd-section" id="consulting">
      <div className="cd-section-head">
        <p className="cd-eyebrow">Consulting &amp; solutions</p>
        <h2>Make work easier to see and manage.</h2>
      </div>
      <div className="cd-services">
        <article>
          <h3>Operations consulting</h3>
          <p>Map the work, identify where it waits, and agree on inputs, owners, and exceptions.</p>
          <Link href="/ax/">Explore Operations AX <span aria-hidden="true">→</span></Link>
        </article>
        <article>
          <h3>Systems and automation</h3>
          <p>Connect the systems people use and automate steps once the rules are clear.</p>
          <Link href="/how-we-work/">See how we work <span aria-hidden="true">→</span></Link>
        </article>
      </div>
    </section>

    <section className="cd-method" id="method">
      <div className="cd-frame cd-editorial">
        <Photo name="groundwork-mountain" width={1440} height={486} alt="" />
        <div>
          <p className="cd-eyebrow">Our approach</p>
          <h2>Groundwork before AI.</h2>
          <p>We define the process, check the data and connect the systems first. AI can then help where the workflow calls for it.</p>
          <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>
        </div>
      </div>
    </section>

    <section className="cd-frame cd-section" id="products">
      <div className="cd-section-head">
        <p className="cd-eyebrow">EZHaru products</p>
        <h2>Tools for a simpler workday.</h2>
        <p>Explore six products by the workflow you need to improve.</p>
      </div>
      <div className="cd-catalog">
        {products.map(([name, slug, copy]) => <article key={slug}>
          <Image src={`${assets}/${slug}_small.png`} width={68} height={68} alt="" />
          <h3>EZHaru {name}</h3>
          <p>{copy}</p>
          <Link href={`/products/${slug}/`}>Explore {name} <span aria-hidden="true">→</span></Link>
        </article>)}
      </div>
    </section>

    <section className="cd-review">
      <div className="cd-frame cd-editorial">
        <Photo name="operational-review" width={1440} height={810} alt="Two professionals reviewing documents together" />
        <div>
          <p className="cd-eyebrow">Getting started</p>
          <h2>Two-Week Operational Review</h2>
          <p>Bring a recurring workflow you want to improve. EZHaru reviews the bottlenecks and outlines what to address first. The review is quoted to your company’s size.</p>
          <ReviewLink />
        </div>
      </div>
    </section>
  </>;
}
