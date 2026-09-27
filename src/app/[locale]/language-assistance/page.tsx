import type { Metadata } from 'next';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import Alert from '@/components/ui/Alert';
import { getSiteConfig, type Locale } from '@/lib/i18n';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Language Help',
    description: 'Free interpreters and translated documents at Freedom Ridge Veterans Resource Center, in Spanish, Chinese, Vietnamese, Russian, Tagalog, Hmong, Punjabi, and more.',
    heroLabel: 'Language help',
    heroTitle: 'Free help in your language',
    heroIntro: 'You can get an interpreter or a translated document at no cost. Tell us the language you need when you call or visit.',
    home: 'Home',
    offerHeading: 'What we offer',
    offer: [
      'A free interpreter, in person or by phone, for any appointment.',
      'Documents and letters read aloud or translated for you.',
      'This whole website in English and Spanish, with a switch at the top of every page.',
      'You never need to bring a family member or friend to interpret for you.',
    ],
    taglinesHeading: 'Free language help: call us',
    taglinesIntro: 'The same message in the languages most often spoken in the Sacramento region:',
    deafHeading: 'Deaf or hard of hearing',
    deaf: (phone: string) =>
      `Call us through the California Relay Service by dialing 711, then ask for ${phone}. We can arrange an American Sign Language interpreter for your appointment.`,
    askHeading: 'How to ask',
    ask: 'Call us or tell the front desk which language you need. If you can, let us know five business days before an appointment so we can book an interpreter. If it is urgent, ask anyway: phone interpreters are available the same day.',
    demoNote:
      'Demo note: the translations on this page follow the standard wording federal programs use for language-access notices. A real organization should have them checked by qualified translators before publishing.',
  },
  es: {
    title: 'Ayuda con el Idioma',
    description: 'Intérpretes y documentos traducidos gratis en Freedom Ridge Veterans Resource Center, en español, chino, vietnamita, ruso, tagalo, hmong, punyabí y más.',
    heroLabel: 'Ayuda con el idioma',
    heroTitle: 'Ayuda gratuita en su idioma',
    heroIntro: 'Puede recibir un intérprete o un documento traducido sin costo. Díganos qué idioma necesita cuando llame o nos visite.',
    home: 'Inicio',
    offerHeading: 'Lo que ofrecemos',
    offer: [
      'Un intérprete gratuito, en persona o por teléfono, para cualquier cita.',
      'Le leemos o traducimos documentos y cartas.',
      'Todo este sitio web en inglés y en español, con un selector en la parte superior de cada página.',
      'Nunca tiene que traer a un familiar o amigo para que le interprete.',
    ],
    taglinesHeading: 'Ayuda gratuita con el idioma: llámenos',
    taglinesIntro: 'El mismo mensaje en los idiomas que más se hablan en la región de Sacramento:',
    deafHeading: 'Personas sordas o con pérdida de audición',
    deaf: (phone: string) =>
      `Llámenos por medio del Servicio de Retransmisión de California marcando el 711 y pida el ${phone}. Podemos conseguir un intérprete de lengua de señas americana (ASL) para su cita.`,
    askHeading: 'Cómo pedirlo',
    ask: 'Llámenos o diga en la recepción qué idioma necesita. Si puede, avísenos cinco días hábiles antes de su cita para reservar un intérprete. Si es urgente, pídalo de todos modos: hay intérpretes por teléfono el mismo día.',
    demoNote:
      'Nota de demostración: las traducciones de esta página siguen la redacción estándar que usan los programas federales para los avisos de acceso lingüístico. Una organización real debe pedir a traductores calificados que las revisen antes de publicarlas.',
  },
} as const;

/* Standard language-access tagline wording ("If you speak X, free language
   assistance is available. Call ..."). Each line is marked with its own lang
   (WCAG 3.1.2 Language of Parts) so a screen reader switches voice, and the
   right-to-left one sets dir. The phone number is isolated with <bdi> so
   bidirectional text cannot reorder its digits. */
const taglines: { lang: string; name: string; before: string; after?: string; dir?: 'rtl' }[] = [
  { lang: 'es', name: 'Español', before: 'ATENCIÓN: Si habla español, tiene a su disposición servicios gratuitos de asistencia lingüística. Llame al' },
  { lang: 'zh-Hant', name: '繁體中文', before: '注意：如果您使用繁體中文，您可以免費獲得語言援助服務。請致電', after: '。' },
  { lang: 'vi', name: 'Tiếng Việt', before: 'CHÚ Ý: Nếu bạn nói Tiếng Việt, có các dịch vụ hỗ trợ ngôn ngữ miễn phí dành cho bạn. Gọi số' },
  { lang: 'ru', name: 'Русский', before: 'ВНИМАНИЕ: Если вы говорите на русском языке, то вам доступны бесплатные услуги перевода. Звоните' },
  { lang: 'tl', name: 'Tagalog', before: 'PAUNAWA: Kung nagsasalita ka ng Tagalog, maaari kang gumamit ng mga serbisyo ng tulong sa wika nang walang bayad. Tumawag sa' },
  { lang: 'hmn', name: 'Hmoob', before: 'LUS CEEV: Yog tias koj hais lus Hmoob, cov kev pab txog lus, muaj kev pab dawb rau koj. Hu rau' },
  { lang: 'pa', name: 'ਪੰਜਾਬੀ', before: 'ਧਿਆਨ ਦਿਓ: ਜੇ ਤੁਸੀਂ ਪੰਜਾਬੀ ਬੋਲਦੇ ਹੋ, ਤਾਂ ਭਾਸ਼ਾ ਵਿੱਚ ਸਹਾਇਤਾ ਸੇਵਾ ਤੁਹਾਡੇ ਲਈ ਮੁਫਤ ਉਪਲਬਧ ਹੈ।', after: "'ਤੇ ਕਾਲ ਕਰੋ।" },
  { lang: 'uk', name: 'Українська', before: 'УВАГА! Якщо ви розмовляєте українською мовою, ви можете звернутися до безкоштовної служби мовної підтримки. Телефонуйте за номером' },
  { lang: 'ko', name: '한국어', before: '주의: 한국어를 사용하시는 경우, 언어 지원 서비스를 무료로 이용하실 수 있습니다.', after: '번으로 전화해 주십시오.' },
  { lang: 'fa', name: 'فارسی', dir: 'rtl', before: 'توجه: اگر به زبان فارسی گفتگو می کنید، تسهیلات زبانی بصورت رایگان برای شما فراهم می باشد. با', after: 'تماس بگیرید.' },
];

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: {
      canonical: `/${locale}/language-assistance/`,
      languages: { en: '/en/language-assistance/', es: '/es/language-assistance/', 'x-default': '/en/language-assistance/' },
    },
  };
}

export default async function LanguageAssistancePage({ params }: { params: Promise<Params> }) {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  const siteConfig = getSiteConfig(locale);
  const phone = siteConfig.phone;

  return (
    <PageShell locale={locale} source="src/app/[locale]/language-assistance/page.tsx">
      <PageHero
        locale={locale}
        label={t.heroLabel}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[{ label: t.home, href: `/${locale}/` }, { label: t.title, href: `/${locale}/language-assistance/` }]}
      />
      <section className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div className="section-inner-narrow prose-body">
          <h2>{t.offerHeading}</h2>
          <ul>
            {t.offer.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>

          <h2>{t.taglinesHeading}</h2>
          <p>{t.taglinesIntro}</p>
          <ul className="tagline-list">
            {taglines.map((tl) => (
              <li key={tl.lang} lang={tl.lang} dir={tl.dir}>
                <p className="tagline-name">{tl.name}</p>
                <p className="tagline-text">
                  {tl.before}{' '}
                  <a href={`tel:${siteConfig.phoneHref}`}>
                    <bdi>{phone}</bdi>
                  </a>
                  {tl.after ? ` ${tl.after}` : '.'}
                </p>
              </li>
            ))}
          </ul>

          <h2>{t.deafHeading}</h2>
          <p>{t.deaf(phone)}</p>

          <h2>{t.askHeading}</h2>
          <p>{t.ask}</p>

          <Alert variant="warning" slim>
            <p>{t.demoNote}</p>
          </Alert>
        </div>
      </section>
    </PageShell>
  );
}
