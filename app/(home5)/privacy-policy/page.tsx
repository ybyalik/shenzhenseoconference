import type { Metadata } from 'next';

import { PRIVACY_TEXT } from '@/lib/legal-text';
import { pageMeta } from '@/lib/seo';
import { LegalPage } from '../_components/LegalPage';

export const metadata: Metadata = pageMeta({
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return <LegalPage text={PRIVACY_TEXT} />;
}
