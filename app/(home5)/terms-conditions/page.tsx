import type { Metadata } from 'next';

import { TERMS_TEXT } from '@/lib/legal-text';
import { pageMeta } from '@/lib/seo';
import { LegalPage } from '../_components/LegalPage';

export const metadata: Metadata = pageMeta({
  path: '/terms-conditions',
});

export default function TermsConditionsPage() {
  return <LegalPage text={TERMS_TEXT} />;
}
