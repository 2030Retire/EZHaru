import Image from 'next/image';
import Link from 'next/link';
import type { Locale } from './data';
import { catalogLine, catalogLineKo } from '@/app/products/voice/copy';

const products = [
  ['Voice', 'voice', catalogLine, catalogLineKo],
  ['Expense', 'expense', 'Give every expense a clear path to review.', '지출 기록을 정리하고 검토 과정을 명확하게 관리하세요.'],
  ['Invoice', 'invoice', 'See what was billed and what still needs follow-up.', '청구 내역과 후속 확인이 필요한 항목을 살펴보세요.'],
  ['Class', 'class', 'Manage members, classes, attendance, and rank promotions for martial arts schools and other class-based businesses.', '도장과 수업 기반 사업의 회원, 수업, 출석, 승급을 관리하세요.'],
  ['PBC', 'pbc', 'Request, collect, and review supporting documents from clients.', '고객에게 증빙 자료를 요청하고, 수집한 자료를 검토하세요.'],
  ['Flow', 'flow', 'Route electronic approvals and automate routine workflow steps.', '전자결재와 승인 흐름을 관리하고 반복 업무를 자동화하세요.'],
] as const;

export function CorporateCatalog({ locale = 'en' }: { locale?: Locale }) {
  const ko = locale === 'ko';
  return <div className="cd-catalog">
    {products.map(([name, slug, enCopy, koCopy]) => <article key={slug}>
      <Image src={`/corporate-home/${slug}_small.png`} width={68} height={68} alt="" />
      <h3>EZHaru {name}</h3>
      <p>{ko ? koCopy : enCopy}</p>
      <Link href={`${ko ? '/ko' : ''}/products/${slug}/`}>
        {ko ? `${name} 살펴보기` : `Explore ${name}`} <span aria-hidden="true">→</span>
      </Link>
    </article>)}
  </div>;
}

export function CorporateProductsPage({ locale = 'en' }: { locale?: Locale }) {
  const ko = locale === 'ko';
  return <>
    <section className="cd-review">
      <div className="cd-frame cd-section">
        <p className="cd-eyebrow">{ko ? 'EZHaru 제품' : 'EZHaru products'}</p>
        <h1>{ko ? '더 단순한 하루를 위한 도구.' : 'Tools for a simpler workday.'}</h1>
        <p className="cd-intro">{ko ? '개선하고 싶은 업무 흐름에 맞는 제품을 찾아보세요.' : 'Explore six products by the workflow you need to improve.'}</p>
      </div>
    </section>
    <section className="cd-frame cd-section" aria-label={ko ? '제품 목록' : 'Product catalog'}>
      <CorporateCatalog locale={locale} />
    </section>
    <section className="cd-review">
      <div className="cd-frame cd-section">
        <h2>{ko ? '어떤 제품이 맞을지 고민되시나요?' : 'Which tool fits your workflow?'}</h2>
        <p className="cd-intro">{ko ? '개선하고 싶은 반복 업무를 알려주세요.' : 'Tell us about a recurring task you want to improve.'}</p>
        <Link className="cd-button" href={ko ? '/ko/contact/' : '/contact/'}>{ko ? '검토 요청' : 'Request a Review'}</Link>
      </div>
    </section>
  </>;
}
