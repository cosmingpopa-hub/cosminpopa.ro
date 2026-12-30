import { CookieSettingsButton } from '@/components/CookieConsent';

export const metadata = {
  title: 'GDPR & Privacy Policy',
  description: 'Privacy policy and GDPR compliance information for cosminpopa.ro',
};

export default function PrivacyPage() {
  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '3rem 1.5rem', fontFamily: 'var(--fb)', color: 'var(--fg)', lineHeight: 1.8 }}>
      <a href="/" style={{ fontFamily: 'var(--fm)', fontSize: '0.85rem', color: 'var(--acc)', textDecoration: 'none' }}>&larr; cosminpopa.ro</a>

      <h1 style={{ fontFamily: 'var(--fh)', fontSize: '2rem', fontWeight: 700, marginTop: '2rem', marginBottom: '1rem' }}>
        Politica de confiden&#x21B;ialitate &amp; GDPR
      </h1>
      <p style={{ color: 'var(--fg-ter)', fontFamily: 'var(--fm)', fontSize: '0.8rem', marginBottom: '2rem' }}>Ultima actualizare: 30 decembrie 2026</p>

      <h2 style={{ fontFamily: 'var(--fh)', fontSize: '1.3rem', fontWeight: 600, marginTop: '2rem', marginBottom: '0.5rem' }}>1. Operator de date</h2>
      <p style={{ color: 'var(--fg-sec)', marginBottom: '1rem' }}>
        Operatorul acestui site este Cosmin-Gabriel Popa, cadru didactic la UMF &bdquo;Gr. T. Popa&rdquo; Ia&#x219;i.
        Contact: cosmin.g.popa@gmail.com
      </p>

      <h2 style={{ fontFamily: 'var(--fh)', fontSize: '1.3rem', fontWeight: 600, marginTop: '2rem', marginBottom: '0.5rem' }}>2. Ce date colect&#x103;m</h2>
      <p style={{ color: 'var(--fg-sec)', marginBottom: '1rem' }}>
        Acest site colecteaz&#x103; date <strong>doar prin Google Analytics</strong>, &#x219;i doar dac&#x103; accepta&#x21B;i cookies.
        Datele colectate includ: pagini vizitate, durata vizitei, tipul dispozitivului, &#x21B;ara de origine.
        <strong> Adresele IP sunt anonimizate</strong> (anonymize_ip: true).
        Nu colect&#x103;m date personale identificabile (nume, email, telefon) prin cookies.
      </p>

      <h2 style={{ fontFamily: 'var(--fh)', fontSize: '1.3rem', fontWeight: 600, marginTop: '2rem', marginBottom: '0.5rem' }}>3. Cookies</h2>
      <p style={{ color: 'var(--fg-sec)', marginBottom: '1rem' }}>
        Folosim un singur tip de cookie: <strong>Google Analytics</strong> (cookie de analiz&#x103;, ter&#x21B; parte).
        Acest cookie se activeaz&#x103; <strong>numai dup&#x103; ce accepta&#x21B;i</strong> bannerul de cookies.
        Dac&#x103; refuza&#x21B;i, nu se instaleaz&#x103; niciun cookie de analiz&#x103;. Alegerea dumneavoastr&#x103; se p&#x103;streaz&#x103; local, &#x00ee;n browser.
      </p>

      <h2 style={{ fontFamily: 'var(--fh)', fontSize: '1.3rem', fontWeight: 600, marginTop: '2rem', marginBottom: '0.5rem' }}>4. Drepturile dumneavoastr&#x103; (GDPR)</h2>
      <p style={{ color: 'var(--fg-sec)', marginBottom: '1rem' }}>
        Conform Regulamentului (UE) 2016/679 (GDPR), ave&#x21B;i dreptul la: accesarea datelor, rectificare, &#x219;tergere,
        restric&#x21B;ionarea prelucr&#x103;rii, portabilitatea datelor, opozi&#x21B;ie la prelucrare.
        Pentru orice solicitare, contacta&#x21B;i-ne la: cosmin.g.popa@gmail.com
      </p>

      <h2 style={{ fontFamily: 'var(--fh)', fontSize: '1.3rem', fontWeight: 600, marginTop: '2rem', marginBottom: '0.5rem' }}>5. Retragerea consim&#x21B;&#x103;m&#x00e2;ntului</h2>
      <p style={{ color: 'var(--fg-sec)', marginBottom: '1rem' }}>
        Pute&#x21B;i retrage sau modifica acordul oric&#x00e2;nd, din <CookieSettingsButton style={{ color: 'var(--acc)', background: 'none', border: 'none', textDecoration: 'underline', cursor: 'pointer', font: 'inherit', padding: 0 }}>Set&#x103;ri cookies</CookieSettingsButton>. La refuz, cookie-urile Google Analytics sunt &#x219;terse.
      </p>

      <hr style={{ border: 'none', borderTop: '1px solid var(--bdr)', margin: '2rem 0' }} />

      <h1 style={{ fontFamily: 'var(--fh)', fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>
        Privacy Policy &amp; GDPR
      </h1>
      <p style={{ color: 'var(--fg-ter)', fontFamily: 'var(--fm)', fontSize: '0.8rem', marginBottom: '2rem' }}>Last updated: December 30, 2026</p>

      <h2 style={{ fontFamily: 'var(--fh)', fontSize: '1.3rem', fontWeight: 600, marginTop: '2rem', marginBottom: '0.5rem' }}>1. Data Controller</h2>
      <p style={{ color: 'var(--fg-sec)', marginBottom: '1rem' }}>
        This website is operated by Cosmin-Gabriel Popa, faculty member at UMF &ldquo;Gr. T. Popa&rdquo; Ia&#x219;i.
        Contact: cosmin.g.popa@gmail.com
      </p>

      <h2 style={{ fontFamily: 'var(--fh)', fontSize: '1.3rem', fontWeight: 600, marginTop: '2rem', marginBottom: '0.5rem' }}>2. Data We Collect</h2>
      <p style={{ color: 'var(--fg-sec)', marginBottom: '1rem' }}>
        This site collects data <strong>only through Google Analytics</strong>, and only if you accept cookies.
        Collected data includes: pages visited, visit duration, device type, country of origin.
        <strong> IP addresses are anonymized</strong> (anonymize_ip: true).
        We do not collect personally identifiable information through cookies.
      </p>

      <h2 style={{ fontFamily: 'var(--fh)', fontSize: '1.3rem', fontWeight: 600, marginTop: '2rem', marginBottom: '0.5rem' }}>3. Cookies</h2>
      <p style={{ color: 'var(--fg-sec)', marginBottom: '1rem' }}>
        We use one type of cookie: <strong>Google Analytics</strong> (third-party analytics cookie).
        This cookie is activated <strong>only after you accept</strong> the cookie banner.
        If you decline, no analytics cookies are set. Your choice is stored locally in your browser.
      </p>

      <h2 style={{ fontFamily: 'var(--fh)', fontSize: '1.3rem', fontWeight: 600, marginTop: '2rem', marginBottom: '0.5rem' }}>4. Your Rights (GDPR)</h2>
      <p style={{ color: 'var(--fg-sec)', marginBottom: '1rem' }}>
        Under Regulation (EU) 2016/679 (GDPR), you have the right to: access your data, rectification, erasure,
        restriction of processing, data portability, and objection to processing.
        For any request, contact us at: cosmin.g.popa@gmail.com
      </p>

      <h2 style={{ fontFamily: 'var(--fh)', fontSize: '1.3rem', fontWeight: 600, marginTop: '2rem', marginBottom: '0.5rem' }}>5. Withdrawing Consent</h2>
      <p style={{ color: 'var(--fg-sec)', marginBottom: '2rem' }}>
        You can withdraw or change your consent at any time in <CookieSettingsButton style={{ color: 'var(--acc)', background: 'none', border: 'none', textDecoration: 'underline', cursor: 'pointer', font: 'inherit', padding: 0 }}>Cookie settings</CookieSettingsButton>. If you decline, the Google Analytics cookies are deleted.
      </p>
    </main>
  );
}
