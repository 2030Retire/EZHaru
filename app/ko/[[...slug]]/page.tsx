import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { KoreanAboutPage, KoreanContactPage, KoreanHomePage, KoreanHowPage, KoreanProductPage, KoreanProductsPage, KoreanSolutionsPage } from '@/components/KoreanPages';
import type { ProductKey } from '@/components/data';
import { PrivacyPolicy } from '@/components/PrivacyPolicy';
import { DeleteAccountPage } from '@/components/DeleteAccountPage';
import { AxPage } from '@/components/AxPage';

const paths = [
  [], ['products'], ['products','voice'], ['products','voice','privacy'], ['products','voice','delete-account'], ['products','expense'], ['products','invoice'], ['products','class'], ['products','pbc'], ['products','flow'],
  ['ax'], ['solutions'], ['how-we-work'], ['about'], ['contact'],
];

export function generateStaticParams() {
  return paths.map(slug => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug?: string[] }> }): Promise<Metadata> {
  const { slug = [] } = await params;
  const key = slug.join('/');
  const titles: Record<string, string> = {'':'홈','products':'제품','products/voice':'Voice','products/voice/privacy':'Voice 개인정보처리방침','products/voice/delete-account':'Voice 계정 삭제','products/expense':'Expense','products/invoice':'Invoice','products/class':'Class','products/pbc':'PBC','products/flow':'Flow','ax':'운영 AX','solutions':'솔루션','how-we-work':'진행 방식','about':'회사 소개','contact':'문의'};
  return { title: titles[key] ?? 'EZHaru', description: '실제 업무를 위한 실용적인 소프트웨어와 자동화.' };
}

export default async function KoreanRoute({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const key = slug.join('/');
  if (key === '') return <KoreanHomePage/>;
  if (key === 'products') return <KoreanProductsPage/>;
  if (key === 'ax') return <AxPage locale="ko"/>;
  if (key === 'solutions') return <KoreanSolutionsPage/>;
  if (key === 'how-we-work') return <KoreanHowPage/>;
  if (key === 'about') return <KoreanAboutPage/>;
  if (key === 'contact') return <KoreanContactPage/>;
  if (key === 'products/voice/privacy') return <PrivacyPolicy locale="ko"/>;
  if (key === 'products/voice/delete-account') return <DeleteAccountPage locale="ko"/>;
  const match = key.match(/^products\/(voice|expense|invoice|class|pbc|flow)$/);
  if (match) return <KoreanProductPage slug={match[1] as ProductKey}/>;
  notFound();
}
