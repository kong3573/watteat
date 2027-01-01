import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { PrivacyPageShell } from '../privacy/privacy-shell';

const TITLE = '왓잇 소개';
const DESCRIPTION =
  '왓잇(watteat.shop)은 집에서 따라 하기 쉬운 한식과 방송 화제 레시피를 모아 둔 사이트입니다. 레시피 정리 방식, 방송 메뉴의 성격, 쿠팡 파트너스 고지를 안내합니다.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: '/about',
    siteName: '왓잇 (Watteat)',
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: '왓잇(Watteat) 소개',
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

export default function AboutPage() {
  return (
    <PrivacyPageShell>
      <article className="bg-white rounded-3xl border border-gray-100 shadow-xl px-5 py-7 sm:px-8 sm:py-10 text-[15px] leading-7 text-gray-700">
        <header className="space-y-3 border-b border-gray-100 pb-6">
          <p className="text-xs font-bold tracking-wide text-amber-700">왓잇 (Watteat)</p>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">왓잇 소개</h1>
          <p>
            왓잇은 집에서 따라 하기 쉬운 한식과 방송 화제 레시피를 모아, 오늘 무엇을 먹을지 고르고 바로
            만들어 볼 수 있게 돕는 사이트입니다.
          </p>
        </header>

        <div className="mt-8 space-y-10">
          <section className="space-y-4" aria-labelledby="what">
            <h2 id="what" className="text-xl font-extrabold text-gray-900">
              어떤 사이트인가요
            </h2>
            <p>
              watteat.shop은 한식 집밥, 분식, 간편 요리와 함께 방송에서 화제가 된 메뉴를 가정에서 재현할 수
              있도록 정리한 레시피 모음입니다. 메뉴를 고르고, 재료와 조리 순서를 확인한 뒤, 필요한 식재료를
              찾아볼 수 있습니다.
            </p>
            <p>
              회원가입 없이 이용할 수 있으며, 페이지는 정적 파일로 제공됩니다. 찜한 메뉴 같은 이용 기록은
              방문자의 브라우저에만 남습니다.
            </p>
          </section>

          <section className="space-y-4" aria-labelledby="how">
            <h2 id="how" className="text-xl font-extrabold text-gray-900">
              레시피를 어떻게 정리하나요
            </h2>
            <p>
              각 레시피는 가정 주방에서 따라 하기 쉽도록 재료, 대략적인 분량, 조리 시간, 난이도, 순서를
              적어 둡니다. 방송에서 소개된 메뉴는 공개된 방송 정보와 일반적으로 알려진 조리 흐름을 바탕으로
              집에서 만들 수 있는 분량과 순서로 다시 정리합니다.
            </p>
            <p>
              같은 요리를 프로그램 이름만 바꿔 여러 페이지로 올리지 않습니다. 한 요리에는 대표 레시피
              페이지 하나를 두고, 재료와 순서가 그 요리에 맞게 이어지도록 관리합니다. 맛, 간, 화력은 집마다
              다르므로 기호에 맞게 조절하면 됩니다.
            </p>
          </section>

          <section className="space-y-4" aria-labelledby="tv">
            <h2 id="tv" className="text-xl font-extrabold text-gray-900">
              방송 화제 레시피 안내
            </h2>
            <p>
              방송·미디어 카테고리의 메뉴는 방송에서 소개되었거나 화제가 된 요리를 집에서 따라 하기 위한
              가정용 버전입니다. 해당 방송사, 제작사, 출연자의 공식 레시피이거나 공식 콘텐츠가 아닙니다.
            </p>
            <p>
              프로그램 이름과 출연자 이름은 어떤 메뉴를 참고했는지 알려 주기 위한 표시입니다. 방송 화면,
              공식 레시피 카드, 상표, 초상의 권리를 왓잇이 갖고 있다는 뜻이 아닙니다.
            </p>
          </section>

          <section className="space-y-4" aria-labelledby="partners">
            <h2 id="partners" className="text-xl font-extrabold text-gray-900">
              쿠팡 파트너스 고지
            </h2>
            <p>
              이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다. 추천
              상품 및 식재료의 가격과 재고는 쿠팡의 사정에 따라 변동될 수 있습니다.
            </p>
            <p>
              제휴 링크를 통해 구매가 이루어지면 운영자가 소정의 수수료를 받을 수 있습니다. 그 수수료
              때문에 이용자가 내는 금액이 늘지는 않습니다. 자세한 개인정보 처리 내용은{' '}
              <Link href="/privacy" className="font-semibold text-red-700 underline underline-offset-2">
                개인정보처리방침
              </Link>
              에서 확인할 수 있습니다.
            </p>
          </section>

          <section className="space-y-3" aria-labelledby="contact">
            <h2 id="contact" className="text-xl font-extrabold text-gray-900">
              문의
            </h2>
            <p>
              사이트 이용, 레시피 내용, 제휴 관련 문의는{' '}
              <Link href="/contact" className="font-semibold text-red-700 underline underline-offset-2">
                문의하기
              </Link>{' '}
              페이지의 안내를 따라 인스타그램으로 보내 주세요.
            </p>
            <p>
              홈페이지:{' '}
              <ExternalLink href="https://watteat.shop">https://watteat.shop</ExternalLink>
            </p>
          </section>
        </div>
      </article>
    </PrivacyPageShell>
  );
}
