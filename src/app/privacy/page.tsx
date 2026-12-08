import type { Metadata } from 'next';

const EFFECTIVE_DATE = '8 December 2026';
const CONTACT_EMAIL = 'namaste@lakhanmandloi.in';

export const metadata: Metadata = {
  title: 'Privacy policy — Lakhan Mandloi Android app',
  description:
    'Privacy policy for the Lakhan Mandloi Android app: it collects, stores and shares no personal data.',
  alternates: { canonical: '/privacy' }
};

const POINTS = [
  'The app does not collect, store, sell or share any personal data.',
  'It has no accounts, sign-in, analytics, crash reporting, advertising or advertising ID.',
  'It requests no device permissions apart from internet access, which it uses only to open links.',
  'Everything you see in the app ships inside it. Searching and filtering happen on your device and nothing leaves it.',
  'Tapping a link (email, GitHub, LinkedIn, this website or a project) opens it in your browser or email app. Those apps and sites have their own privacy policies.',
  'The "Share profile" button uses Android’s share sheet. You choose whether and where to share.'
];

export default function PrivacyPolicy() {
  return (
    <main className="mx-auto max-w-3xl rounded-lg bg-white p-6 shadow-sm lg:p-10">
      <article className="space-y-4 text-gray-700">
        <h1 className="text-2xl font-bold text-gray-900">
          Privacy policy — Lakhan Mandloi Android app
        </h1>
        <p className="text-sm text-gray-500">Effective {EFFECTIVE_DATE}</p>
        <p>
          This policy covers the &ldquo;Lakhan Mandloi&rdquo; app on Google Play
          (package <code>com.annapurna.farM</code>), a personal profile app that
          shows Lakhan Mandloi&rsquo;s skills, experience and projects.
        </p>
        <h2 className="text-lg font-semibold text-gray-900">Data</h2>
        <ul className="list-disc space-y-2 pl-6">
          {POINTS.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <h2 className="text-lg font-semibold text-gray-900">Children</h2>
        <p>
          The app is meant for adults and does not knowingly collect data from
          anyone, including children.
        </p>
        <h2 className="text-lg font-semibold text-gray-900">Changes</h2>
        <p>
          If the app ever starts handling personal data, this page will be
          updated before that version is released, with a new effective date.
        </p>
        <h2 className="text-lg font-semibold text-gray-900">Contact</h2>
        <p>
          Questions:{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-violet-700 underline hover:text-violet-900"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
      </article>
    </main>
  );
}
