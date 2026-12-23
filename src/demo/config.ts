import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'horse-riding-long-rein',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@hollinmoor.example',
  referencePrefix: 'HM',
  sampleNotes: [
    'I rode until I was twelve, so about thirty years ago. Slowly, please.',
    'A bit nervous of big horses. Happy to stay on the ground for most of it.',
    'My sister is coming to watch. Is there somewhere dry to stand?',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Judith Alderson', email: 'judith.alderson@example.com', phone: '01748 555 0112' },
    { name: 'Sam Okonjo', email: 'sam.okonjo@example.com', phone: '07700 555 0128' },
    { name: 'Meera Chaudhry', email: 'meera.chaudhry@example.com', phone: '07700 555 0133' },
    { name: 'Tom Raine', email: 'tom.raine@example.com', phone: '01748 555 0156' },
    { name: 'Fiona Metcalfe', email: 'fiona.metcalfe@example.com', phone: '01969 555 0171' },
    { name: 'Lucas Brandt', email: 'lucas.brandt@example.com', phone: '07700 555 0104' },
    { name: 'Hannah Coates', email: 'hannah.coates@example.com', phone: '01325 555 0189' },
    { name: 'Dev Patel', email: 'dev.patel@example.com', phone: '07700 555 0162' },
    { name: 'Ruth Hird', email: 'ruth.hird@example.com', phone: '01748 555 0117' },
    { name: 'Callum Dent', email: 'callum.dent@example.com', phone: '07700 555 0195' },
  ],
};
