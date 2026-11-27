import type { Metadata } from 'next';
import { DeleteAccountPage } from '@/components/DeleteAccountPage';

export const metadata: Metadata = {
  title: 'Delete your Voice account',
  description: 'Request permanent deletion of your EZHaru Voice account and server-side account data.',
  alternates: {
    canonical: 'https://ezharu.co/products/voice/delete-account/',
    languages: {
      en: 'https://ezharu.co/products/voice/delete-account/',
      ko: 'https://ezharu.co/ko/products/voice/delete-account/',
    },
  },
};

export default function Page() {
  return <DeleteAccountPage/>;
}
