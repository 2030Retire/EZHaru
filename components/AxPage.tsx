import Image from 'next/image';
import Link from 'next/link';
import { BrandGlyph, PageHero, SectionHead, localizePath } from './Site';
import type { Locale } from './data';

const copy = {
  en: {
    eyebrow: 'OPERATIONS AX',
    title: 'Keep the systems you have. Hand the repetitive work to AI.',
    lead: 'On top of the ERP or accounting system you already run, we connect and automate the logistics and operations work your team fills in with spreadsheets and email. Start small, and see the result in your own numbers.',
    ask: 'First meeting: show us one report your team rebuilds by hand every week.',
    steps: [
      ['connect', 'Connect', 'Read-only connections to your ERP, warehouse tools, spreadsheets and mailboxes. Existing systems stay untouched.'],
      ['search', 'See', 'Orders, shipments, stock and requests on one screen. Only what is stuck turns red.'],
      ['automation', 'Automate', 'AI takes repetitive steps such as sorting email, looking up orders, building reports and writing up meetings. People decide.'],
      ['data', 'Measure', 'Each month we show the manual tasks removed, what was handled automatically and how the backlog shrank, so you have something concrete to report.'],
    ],
    axHead: ['AX', 'AX in four plain steps', 'AX (AI transformation) is not buying another system. It is connecting the systems and data you already have, handing repetitive steps to AI, and confirming the effect in numbers.'],
    fitHead: ['WHO IT FITS', 'The system is there, but the work runs in spreadsheets', 'Too early or too costly for another big system, yet the current one doesn’t cover the daily work. We close that gap with small projects.'],
    fit: [
      { title: 'One ERP or accounting system, lots of spreadsheets', items: ['Orders, shipments and stock are checked across systems and spreadsheets', 'A small IT team, so small improvements keep slipping', 'The same reports are rebuilt by hand every week'] },
      { title: 'Subsidiaries running a headquarters ERP', items: ['The HQ system can’t be changed, so local gaps live in spreadsheets', 'We only read HQ systems, which keeps HQ IT approval simple', 'We work in Korean and English, with expatriate managers and local teams alike'] },
    ],
    projectsHead: ['FIRST PROJECTS', 'Where we usually start', 'Each is small enough to finish quickly and big enough for the team to feel the difference.'],
    today: 'Today', after: 'After',
    projects: [
      ['Orders & shipping', 'Order-to-ship visibility', 'Answering “where is this order?” means checking the ERP, the warehouse system and an email thread.', 'Every order line from entry to shipped and invoiced on one row, with the stuck ones flagged and the reason shown.'],
      ['Warehouse', 'Counts and inventory accuracy', 'Paper count sheets re-typed into Excel and matched to the book days later.', 'Tablet counts by barcode or serial, compared with the book the same day, follow-ups assigned to people.'],
      ['Requests', 'Shared inbox to organized work', 'Customer, supplier and internal requests pile up in one mailbox.', 'Each email becomes a tracked request; AI reads it, looks up the order or item, and routes it to the right person.'],
      ['Reporting', 'Reports that build themselves', 'The same shipping and stock report every morning, the same management table every week, rebuilt from exports.', 'It refreshes overnight, and the team spends the morning on the exceptions.'],
    ],
    casesHead: ['FROM THE WORK', 'What we found when we looked', 'The bottleneck is rarely where it first appears.'],
    cases: [
      ['When the bottleneck was neither equipment nor headcount', 'Shipping looked slow and invisible. The real issue was a manual scheduling layer needing five updates per shipment, even though the systems of record already exchanged data.'],
      ['When a person was bridging two systems', 'Instead of improving the manual calendar, we removed it. Existing systems fed a floor board and an office view directly, across five sites and three time zones.'],
      ['When every case was reviewed by hand', 'The system first recorded its decision beside the human one, then confirmed after a delay, and acted on its own only once agreement had been proven.'],
    ],
    howMore: 'See the full process →',
    flowHead: ['THE TOOLKIT', 'EZHaru AX runs on EZHaru Flow', 'EZHaru Flow is the working toolkit we bring to every project, adapted to each customer’s processes and terms. Live demos are shown by our team.'],
    flowCta: 'See EZHaru Flow', demoCta: 'Request a live demo',
    howHead: ['HOW WE WORK', 'Start small, then grow'],
    how: [
      ['support', 'First meeting', 'No charge', 'We show a demo set up in your industry’s terms and talk through where time is likely being lost.'],
      ['search', 'Process review', 'Quoted to your size · credited if a project follows', 'Interviews with the people doing the work, plus your documents and spreadsheets, give a list of today’s manual work, the improvements worth making and a project proposal with scope and a phase-by-phase estimate.'],
      ['settings', 'Project and run', 'One process at a time', 'We improve one process end to end, keep it running, and move to the next once the first one pays off.'],
    ],
    measureHead: ['SEEING THE CHANGE', 'Making the change visible', 'We don’t claim “productivity up X%”. We show the work that disappeared, the counts the system keeps on its own, and the backlog that shrank.'],
    measures: [
      ['check', 'Manual tasks removed', 'Reports rebuilt, re-typing and lookups, listed with how often they happened.'],
      ['automation', 'Handled automatically', 'Requests sorted and routed, order lines checked overnight.'],
      ['process', 'Backlog trend', 'How the stuck orders and stock differences found on day one shrink week by week.'],
      ['support', 'Time to respond', 'From request to owner and first reply, from system timestamps.'],
    ],
    measureNote: 'Better operations show up in finance too: shipments invoiced on time, year-end stock that holds up, quieter month-end closes.',
    whoHead: ['WHO WE ARE', 'Built by people who ran the operation', 'EZHaru is led by people who ran PI programs and IT operations for years at mid-size and large manufacturers and distributors: warehouse system launches, order-to-ship and inventory redesign, and running those systems afterwards. We also know how work moves between headquarters and a subsidiary.'],
    who: ['Warehouse and logistics operations', 'Order-to-ship and inventory processes', 'ERP, warehouse and CRM integration', 'Practical AI on email, documents and recordings', 'Korean and English'],
    closing: 'Bring one spreadsheet. We’ll show you what it’s hiding.',
    closingCta: 'Book a first meeting',
  },
  ko: {
    eyebrow: '제조·유통 기업의 운영 AX',
    title: '있는 시스템은 그대로. 반복 업무는 AI로 가볍게.',
    lead: '지금 쓰는 ERP·회계 시스템 위에서, 엑셀과 메일로 메우던 물류·운영 업무를 연결하고 자동화합니다. 작게 시작해서, 귀사의 숫자로 효과를 보여 드립니다.',
    ask: '첫 미팅: 매주 손으로 다시 만드는 보고서 하나만 보여 주세요.',
    steps: [
      ['connect', '연결', 'ERP, 창고 시스템, 엑셀, 메일함의 데이터를 읽기 전용으로 모읍니다. 기존 시스템은 건드리지 않습니다.'],
      ['search', '파악', '주문·출고·재고·요청이 한 화면에. 막힌 건만 빨간색으로 표시됩니다.'],
      ['automation', '자동화', '메일 분류, 주문 조회, 보고서 작성, 회의 기록 같은 반복 업무를 AI가 맡고, 결정은 사람이 합니다.'],
      ['data', '측정', '없어진 수작업, 자동 처리 건수, 줄어든 미결 건을 매달 보여 드립니다. 경영진에게 보고할 근거가 남습니다.'],
    ],
    axHead: ['AX', 'AX를 네 단계로 풀면', 'AX(AI 전환)는 새 시스템을 들이는 일이 아닙니다. 이미 있는 시스템과 데이터를 연결하고, 반복 업무를 AI에 맡기고, 효과를 숫자로 확인하는 과정입니다.'],
    fitHead: ['이런 회사에 맞습니다', '시스템은 있는데, 일은 엑셀에서 돌아가는 곳', '큰 시스템을 새로 들이기엔 부담스럽고, 지금 시스템만으로는 현장 업무가 다 안 되는 회사. 저희는 그 틈을 작은 프로젝트로 메웁니다.'],
    fit: [
      { title: 'ERP·회계 시스템 하나 + 엑셀이 많은 회사', items: ['주문·출고·재고 확인을 시스템 여러 개와 엑셀로 맞춰 본다', 'IT 인력이 적어 작은 개선이 계속 밀린다', '같은 보고서를 매주 손으로 다시 만든다'] },
      { title: '본사 ERP를 쓰는 해외 법인', items: ['본사 시스템은 바꿀 수 없고, 현지 업무에 안 맞는 부분은 엑셀로 메운다', '저희는 본사 시스템을 읽기만 해서 본사 IT 승인이 쉽다', '한국어와 영어로 일해 주재원과 현지 팀 모두와 바로 소통한다'] },
    ],
    projectsHead: ['첫 프로젝트', '보통 이렇게 시작합니다', '모두 빨리 끝낼 만큼 작고, 팀이 차이를 체감할 만큼 큰 일입니다.'],
    today: '지금', after: '개선 후',
    projects: [
      ['주문·출고', '주문→출고 현황 한눈에', '“이 주문 어디 있나요?”에 답하려고 ERP, 창고 시스템, 메일을 차례로 확인합니다.', '주문 라인마다 접수부터 출고·청구까지 한 줄에. 막힌 건은 사유와 함께 표시됩니다.'],
      ['창고', '실사와 재고 정확도', '종이 실사표를 엑셀에 다시 입력하고, 며칠 뒤에야 장부와 맞춥니다.', '태블릿으로 바코드·시리얼을 찍고, 당일 장부와 비교해 후속 조치를 담당자에게 배정합니다.'],
      ['요청', '공용 메일함을 업무 목록으로', '고객·공급사·사내 요청이 한 메일함에 쌓이고, 시간 나는 사람이 답합니다.', '메일 한 통이 요청 한 건이 됩니다. AI가 읽고 주문·품목을 조회해 맞는 담당자에게 넘깁니다.'],
      ['보고', '저절로 만들어지는 보고서', '매일 아침 같은 출고·재고 보고서를, 매주 같은 경영 보고 표를 다시 만듭니다.', '밤사이 자동으로 갱신되고, 팀은 아침에 예외 건만 봅니다.'],
    ],
    casesHead: ['현장 사례', '들여다보니 이랬습니다', '병목은 처음 보이는 곳에 있지 않은 경우가 많습니다.'],
    cases: [
      ['병목이 장비도 인력도 아니었을 때', '출고가 느리고 현황이 안 보였습니다. 원인은 출고 한 건마다 다섯 번 손으로 고치던 일정표였습니다. 시스템끼리는 이미 데이터를 주고받고 있었습니다.'],
      ['사람이 두 시스템 사이를 잇고 있을 때', '수작업 일정표를 고치는 대신 없앴습니다. 기존 시스템이 현장 보드와 사무실 화면에 상태를 바로 보내게 했고, 5개 사이트·3개 시간대에서 같은 화면을 봅니다.'],
      ['모든 건을 사람이 하나씩 검토할 때', '처음엔 시스템 판단을 사람 판단 옆에 기록만 했고, 다음엔 일정 시간 뒤 확정, 일치가 충분히 확인된 뒤에야 바로 처리하게 했습니다.'],
    ],
    howMore: '진행 방식 자세히 보기 →',
    flowHead: ['도구', 'EZHaru AX는 EZHaru Flow 위에서 돌아갑니다', 'EZHaru Flow는 저희가 프로젝트마다 가져가는 작동하는 도구이며, 고객마다 업무와 용어에 맞게 조정합니다. 라이브 데모는 담당자가 직접 보여 드립니다.'],
    flowCta: 'EZHaru Flow 보기', demoCta: '라이브 데모 요청',
    howHead: ['진행 방식', '작게 시작해 넓혀 갑니다'],
    how: [
      ['support', '첫 미팅', '비용 없음', '귀사 업종에 맞춘 데모를 보여 드리고, 어디서 시간이 새고 있을지 함께 짚어 봅니다.'],
      ['search', '업무 진단', '규모별 견적 · 프로젝트로 이어지면 전액 차감', '실무자 인터뷰와 업무 자료·엑셀 보고서로 지금 손으로 하는 일을 정리하고, 개선 후보와 효과, 범위와 단계별 견적이 담긴 프로젝트 제안을 드립니다.'],
      ['settings', '프로젝트와 운영', '한 번에 프로세스 하나', '프로세스 하나를 처음부터 끝까지 개선하고, 계속 운영하면서 성과가 나면 다음 프로세스로 넓힙니다.'],
    ],
    measureHead: ['변화 확인', '달라진 것을 눈에 보이게', '“생산성 몇 % 향상” 같은 말은 하지 않습니다. 대신 없어진 일, 시스템이 스스로 센 숫자, 줄어든 미결 건으로 보여 드립니다.'],
    measures: [
      ['check', '없어진 수작업', '매주 다시 만들던 보고서, 재입력, 반복 조회 목록과 빈도.'],
      ['automation', '자동 처리 건수', '자동 분류·배정된 요청, 밤사이 대사한 주문 라인.'],
      ['process', '미결 건 추이', '첫날 찾은 막힌 주문·재고 차이가 주마다 얼마나 줄었나.'],
      ['support', '응답까지 걸린 시간', '요청 접수부터 담당자 배정·첫 회신까지(시스템 기록).'],
    ],
    measureNote: '운영이 좋아지면 재무에도 드러납니다. 출고 건이 제때 청구되고, 연말 재고가 맞고, 월말 결산이 조용해집니다.',
    whoHead: ['회사 소개', '현장 운영을 해 본 사람들이 만듭니다', 'EZHaru는 중견·대기업 제조·유통사에서 PI 프로젝트와 IT 운영을 오랫동안 이끈 사람들이 운영합니다. 창고 시스템 구축, 주문→출고·재고 프로세스 재설계, 구축 이후의 시스템 운영까지 직접 해 왔습니다. 본사와 법인 사이에서 일이 어떻게 오가는지도 압니다.'],
    who: ['창고·물류 운영', '주문→출고, 재고 프로세스', 'ERP·창고 시스템·CRM 연동', '메일·문서·녹음에 쓰는 실용 AI', '한국어·영어'],
    closing: '엑셀 파일 하나만 가져오세요. 그 안에 숨은 것을 보여 드립니다.',
    closingCta: '첫 미팅 잡기',
  },
} as const;

type Glyph = Parameters<typeof BrandGlyph>[0]['name'];

export function AxPage({ locale = 'en' }: { locale?: Locale }) {
  const t = copy[locale];
  const href = (path: string) => localizePath(locale, path);
  return <>
    <PageHero locale={locale} eyebrow={t.eyebrow} title={t.title} copy={t.lead} visual={<div className="steps-visual">{t.steps.map(([icon, title, body]) => <div key={title}><BrandGlyph name={icon as Glyph}/><p><b>{title}</b><small>{body}</small></p></div>)}</div>}/>
    <div className="ax-ask"><div className="shell"><BrandGlyph name="document"/><p>{t.ask}</p></div></div>

    <section className="section"><div className="shell"><SectionHead eyebrow={t.axHead[0]} title={t.axHead[1]} copy={t.axHead[2]}/>
      <div className="discipline-grid">{t.steps.map(([icon, title, body], i) => <article key={title}><BrandGlyph name={icon as Glyph}/><h3><small className="ax-n">0{i + 1}</small> {title}</h3><p>{body}</p></article>)}</div>
    </div></section>

    <section className="section fit-section"><div className="shell"><SectionHead eyebrow={t.fitHead[0]} title={t.fitHead[1]} copy={t.fitHead[2]}/>
      <div className="fit-grid">{t.fit.map(col => <article key={col.title}><span>{col.title}</span><ul>{col.items.map(item => <li key={item}>✓ {item}</li>)}</ul></article>)}</div>
    </div></section>

    <section className="section"><div className="shell"><SectionHead eyebrow={t.projectsHead[0]} title={t.projectsHead[1]} copy={t.projectsHead[2]}/>
      <div className="ax-projects">{t.projects.map(([tag, title, before, after]) => <article key={title}><small>{tag}</small><h3>{title}</h3><p className="ax-before"><b>{t.today}</b>{before}</p><p className="ax-after"><b>{t.after}</b>{after}</p></article>)}</div>
    </div></section>

    <section className="section service-areas"><div className="shell"><SectionHead eyebrow={t.casesHead[0]} title={t.casesHead[1]} copy={t.casesHead[2]}/>
      <div className="ax-cases">{t.cases.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
    </div></section>

    <section className="section ax-flow"><div className="shell ax-flow-inner">
      <div className="ax-flow-mark"><Image src="/images/symbols/flow.png" alt="EZHaru Flow" width={1254} height={1254}/></div>
      <div><SectionHead eyebrow={t.flowHead[0]} title={t.flowHead[1]} copy={t.flowHead[2]}/><div className="actions"><Link className="button" href={href('/contact/')}>{t.demoCta} <span aria-hidden="true">→</span></Link><Link className="button secondary" href={href('/products/flow/')}>{t.flowCta}</Link></div></div>
    </div></section>

    <section className="section"><div className="shell"><SectionHead eyebrow={t.howHead[0]} title={t.howHead[1]}/>
      <div className="phase-grid ax-phase">{t.how.map(([icon, title, meta, body], i) => <article key={title}><BrandGlyph name={icon as Glyph}/><span>0{i + 1}</span><small>{meta}</small><h2>{title}</h2><p>{body}</p></article>)}</div>
      <p className="ax-note"><Link className="text-link" href={href('/how-we-work/')}>{t.howMore}</Link></p>
    </div></section>

    <section className="section discipline-section"><div className="shell"><SectionHead eyebrow={t.measureHead[0]} title={t.measureHead[1]} copy={t.measureHead[2]}/>
      <div className="discipline-grid">{t.measures.map(([icon, title, body]) => <article key={title}><BrandGlyph name={icon as Glyph}/><h3>{title}</h3><p>{body}</p></article>)}</div>
      <p className="ax-note">{t.measureNote}</p>
    </div></section>

    <section className="section fit-section"><div className="shell ax-who"><SectionHead eyebrow={t.whoHead[0]} title={t.whoHead[1]} copy={t.whoHead[2]}/>
      <div className="fit-grid ax-who-list"><article><ul>{t.who.map(item => <li key={item}>✓ {item}</li>)}</ul></article></div>
    </div></section>

    <section className="quote-band"><div className="shell"><p>{t.closing}</p><Link className="button" href={href('/contact/')}>{t.closingCta} →</Link></div></section>
  </>;
}
