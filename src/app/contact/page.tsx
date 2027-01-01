import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { PrivacyPageShell } from '../privacy/privacy-shell';

const TITLE = '문의하기';
const DESCRIPTION =
  '왓잇(watteat.shop) 문의는 인스타그램 @watteat_official 다이렉트 메시지로 받습니다. 개인 이메일과 전화번호는 공개하지 않습니다.';
const INSTAGRAM_URL = 'https://www.instagram.com/watteat_official/';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: '/contact',
    siteName: '왓잇 (Watteat)',
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: '왓잇(Watteat) 문의하기',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-red-700 underline underline-offset-2 break-all"
    >
      {children}
    </a>
  );
}

export default function ContactPage() {
  return (
    <PrivacyPageShell>
      <article className="bg-white rounded-3xl border border-gray-100 shadow-xl px-5 py-7 sm:px-8 sm:py-10 text-[15px] leading-7 text-gray-700">
        <header className="space-y-3 border-b border-gray-100 pb-6">
          <p className="text-xs font-bold tracking-wide text-amber-700">왓잇 (Watteat)</p>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">문의하기</h1>
          <p>
            왓잇 이용, 레시피 내용, 제휴·광고 관련 문의는 인스타그램 계정으로 보내 주세요. 개인 이메일과
            전화번호는 이 사이트에 공개하지 않습니다.
          </p>
        </header>

        <div className="mt-8 space-y-10">
          <section className="space-y-4" aria-labelledby="instagram">
            <h2 id="instagram" className="text-xl font-extrabold text-gray-900">
              인스타그램으로 문의하기
            </h2>
            <p>
              공식 계정{' '}
              <ExternalLink href={INSTAGRAM_URL}>@watteat_official</ExternalLink>
              의 다이렉트 메시지(DM)로 문의해 주세요.
            </p>
            <p>
              계정 주소:{' '}
              <ExternalLink href={INSTAGRAM_URL}>{INSTAGRAM_URL}</ExternalLink>
            </p>
            <p>
              메시지를 보낼 때는 문의 내용과, 해당 레시피가 있으면 메뉴 이름이나 페이지 주소를 함께
              적어 주시면 확인이 빠릅니다.
            </p>
          </section>

          <section className="space-y-4" aria-labelledby="notes">
            <h2 id="notes" className="text-xl font-extrabold text-gray-900">
              문의 전에 확인할 내용
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                사이트 소개와 방송 레시피 안내는{' '}
                <Link href="/about" className="font-semibold text-red-700 underline underline-offset-2">
                  왓잇 소개
                </Link>
                에 있습니다.
              </li>
              <li>
                개인정보와 쿠키, 쿠팡 파트너스 안내는{' '}
                <Link href="/privacy" className="font-semibold text-red-700 underline underline-offset-2">
                  개인정보처리방침
                </Link>
                에 있습니다.
              </li>
              <li>쿠팡 주문, 배송, 환불은 쿠팡 고객센터에서 처리됩니다.</li>
            </ul>
          </section>
        </div>
      </article>
    </PrivacyPageShell>
  );
}
