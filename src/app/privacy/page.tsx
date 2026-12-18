import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { PrivacyPageShell } from './privacy-shell';

const TITLE = '개인정보처리방침';
const DESCRIPTION =
  '왓잇(watteat.shop) 개인정보처리방침. 회원가입 없는 레시피 사이트의 이용 정보, 쿠키, 쿠팡 파트너스 안내와 운영자용 유튜브 업로드 도구 왓잇 업로더의 Google 사용자 데이터 이용을 설명합니다.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/privacy',
  },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: '/privacy',
    siteName: '왓잇 (Watteat)',
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: '왓잇(Watteat) 개인정보처리방침',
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

export default function PrivacyPage() {
  return (
    <PrivacyPageShell>
      <article className="bg-white rounded-3xl border border-gray-100 shadow-xl px-5 py-7 sm:px-8 sm:py-10 text-[15px] leading-7 text-gray-700">
        <header className="space-y-3 border-b border-gray-100 pb-6">
          <p className="text-xs font-bold tracking-wide text-amber-700">왓잇 (Watteat)</p>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">개인정보처리방침</h1>
          <p>
            시행일: <time dateTime="2026-12-18">2026년 12월 18일</time>
          </p>
          <p>
            왓잇(watteat.shop) 운영자(이하 “운영자”)는 레시피 사이트{' '}
            <ExternalLink href="https://watteat.shop">https://watteat.shop</ExternalLink>과, 운영자가
            자신의 YouTube 채널에 영상을 올리는 내부 도구 <strong className="text-gray-900">왓잇 업로더</strong>가
            정보를 어떻게 다루는지 이 방침에서 설명합니다.
          </p>
          <p>
            연락처:{' '}
            <a className="font-semibold text-red-700 underline underline-offset-2" href="mailto:lollinsegong@gmail.com">
              lollinsegong@gmail.com
            </a>
          </p>
        </header>

        <div className="mt-8 space-y-10">
          <section className="space-y-4" aria-labelledby="recipe-site">
            <h2 id="recipe-site" className="text-xl font-extrabold text-gray-900">
              1. 레시피 사이트
            </h2>
            <p>
              watteat.shop은 오늘 먹을 메뉴, 조리 순서, 식재료 구매 링크를 보여주는 사이트입니다. 페이지는 정적
              파일로 제공되며, 이용자 계정을 저장하는 서버를 두지 않습니다.
            </p>

            <h3 className="text-base font-extrabold text-gray-900">계정</h3>
            <p>
              회원가입, 로그인, 이용자 계정이 없습니다. 이름, 이메일, 전화번호, 주소 같은 정보를 입력받는 기능도
              없습니다.
            </p>

            <h3 className="text-base font-extrabold text-gray-900">브라우저 안에만 남는 정보</h3>
            <p>
              아래 정보는 이용자의 브라우저 로컬 저장소에만 남습니다. 왓잇 서버로 보내지 않습니다. 브라우저에서 이
              사이트의 저장 데이터를 지우면 함께 삭제됩니다.
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>찜한 메뉴</li>
              <li>메뉴를 연 횟수, 룰렛에 나온 횟수와 시각</li>
              <li>
                쿠팡 링크를 누른 기록(메뉴 이름, 상품 검색어, 시각, 이동한 주소). 그 브라우저에서 클릭 수를 세는
                용도이며, 최근 500건만 남습니다.
              </li>
            </ul>
            <p>
              관리자 화면을 연 브라우저에는 제휴 설정이 추가로 저장될 수 있습니다. 이 값도 그 브라우저 안에만
              있습니다.
            </p>

            <h3 className="text-base font-extrabold text-gray-900">Google Analytics와 쿠키</h3>
            <p>
              모든 페이지에 Google Analytics(측정 ID <code className="text-[13px]">G-EVNL0VPBYB</code>, gtag.js)가
              들어 있습니다. 방문한 페이지와 이용 통계가 Google에 전송됩니다. 밀키트·식재료 등 상품 버튼을 누르면
              클릭 이벤트(<code className="text-[13px]">coupang_click</code> 또는{' '}
              <code className="text-[13px]">affiliate_click</code>)와 함께 플랫폼, 메뉴 이름, 상품 유형, 검색어,
              이동 주소가 Google Analytics로 전송됩니다. 이 스크립트가 쿠키(예:{' '}
              <code className="text-[13px]">_ga</code>)를 설정합니다. 왓잇 코드는 쿠키를 직접 만들지 않습니다.
            </p>
            <p>
              통계의 처리와 보관은 Google의 정책을 따릅니다.{' '}
              <ExternalLink href="https://policies.google.com/privacy">Google 개인정보처리방침</ExternalLink>
            </p>
            <p>브라우저에서 쿠키를 차단하면 이 수집을 줄일 수 있습니다.</p>

            <h3 className="text-base font-extrabold text-gray-900">광고</h3>
            <p>
              페이지에는 광고 스크립트와 광고 슬롯이 없어, 사이트가 직접 띄우는 광고는 없습니다. 사이트 확인을 위해
              Google AdSense 게시자 계정(<code className="text-[13px]">ca-pub-0308430113011844</code>)이{' '}
              <code className="text-[13px]">ads.txt</code>와 메타 태그에 등록되어 있습니다. 광고를 실제로 게재하게
              되면 이 방침을 수정합니다.
            </p>

            <h3 className="text-base font-extrabold text-gray-900">쿠팡 파트너스와 외부 링크</h3>
            <p>
              식재료와 밀키트 버튼은 쿠팡 파트너스 제휴 링크입니다. 이 링크를 통해 구매가 이루어지면 운영자가 소정의
              수수료를 받을 수 있습니다. 그 수수료 때문에 이용자가 내는 금액이 늘지는 않습니다. 상품 가격과 재고는
              쿠팡의 사정에 따라 달라질 수 있습니다.
            </p>
            <p>
              링크를 누르면 쿠팡으로 이동하고, 이후의 정보 처리는 쿠팡의 개인정보처리방침이 적용됩니다.{' '}
              <ExternalLink href="https://privacy.coupang.com/ko/">쿠팡 개인정보처리방침</ExternalLink>
            </p>
            <p>왓잇은 이용자의 쿠팡 계정, 결제 정보, 주문 내역을 받지 않습니다.</p>
          </section>

          <section className="space-y-4" aria-labelledby="uploader">
            <h2 id="uploader" className="text-xl font-extrabold text-gray-900">
              2. 왓잇 업로더
            </h2>
            <p>
              왓잇 업로더는 레시피 사이트 방문자에게 제공되는 기능이 아닙니다. 운영자만 사용하며, 운영자 자신의
              YouTube 채널에 영상을 업로드하는 내부 도구입니다. YouTube Data API를 사용합니다.
            </p>

            <h3 className="text-base font-extrabold text-gray-900">접근하는 Google 사용자 데이터</h3>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>운영자 본인의 Google 계정만 사용합니다. 다른 사람의 Google 계정에는 접근하지 않습니다.</li>
              <li>사이트 방문자의 정보를 수집하지 않고, 레시피 사이트의 이용 기록과 연결하지 않습니다.</li>
              <li>
                요청하는 권한은 <code className="text-[13px]">youtube.upload</code>와{' '}
                <code className="text-[13px]">youtube</code>입니다.
                <ul className="list-disc pl-5 mt-1.5 space-y-1">
                  <li>
                    <ExternalLink href="https://www.googleapis.com/auth/youtube.upload">
                      https://www.googleapis.com/auth/youtube.upload
                    </ExternalLink>
                  </li>
                  <li>
                    <ExternalLink href="https://www.googleapis.com/auth/youtube">
                      https://www.googleapis.com/auth/youtube
                    </ExternalLink>
                  </li>
                </ul>
              </li>
              <li>
                이 권한은 운영자가 선택한 영상을 운영자 자신의 YouTube 채널에 업로드하는 데 사용합니다.
              </li>
            </ul>

            <h3 className="text-base font-extrabold text-gray-900">저장, 공유, 판매</h3>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>OAuth 토큰은 운영자의 개인 기기에만 저장합니다. watteat.shop 서버에는 저장하지 않습니다.</li>
              <li>Google에서 받은 정보를 제3자에게 제공하거나 판매하지 않습니다.</li>
              <li>Google 사용자 데이터를 광고 목적으로 사용하지 않습니다.</li>
              <li>
                접근 권한은{' '}
                <ExternalLink href="https://myaccount.google.com/permissions">
                  https://myaccount.google.com/permissions
                </ExternalLink>
                에서 취소할 수 있습니다. 취소하면 업로더는 그 계정으로 더 이상 영상을 올릴 수 없습니다.
              </li>
            </ul>

            <h3 className="text-base font-extrabold text-gray-900">Google API 정책</h3>
            <p>
              왓잇 업로더가 Google API에서 받은 정보를 사용하는 방식은{' '}
              <ExternalLink href="https://developers.google.com/terms/api-services-user-data-policy">
                Google API Services User Data Policy
              </ExternalLink>
              를 준수하며, 여기에는 Limited Use(제한적 사용) 요구사항이 포함됩니다.
            </p>
            <p>관련 정책은 아래와 같습니다.</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                YouTube 서비스 약관:{' '}
                <ExternalLink href="https://www.youtube.com/t/terms">https://www.youtube.com/t/terms</ExternalLink>
              </li>
              <li>
                Google 개인정보처리방침:{' '}
                <ExternalLink href="https://policies.google.com/privacy">
                  https://policies.google.com/privacy
                </ExternalLink>
              </li>
            </ul>
          </section>

          <section className="space-y-4" aria-labelledby="retention">
            <h2 id="retention" className="text-xl font-extrabold text-gray-900">
              3. 보관 기간
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                브라우저에 저장된 찜, 이용 기록, 클릭 기록은 이용자가 그 브라우저의 사이트 데이터를 삭제할 때까지 그
                기기에만 남습니다. 운영자 서버에는 보관하지 않습니다.
              </li>
              <li>Google Analytics 데이터의 보관은 Google의 설정과 정책을 따릅니다.</li>
              <li>
                왓잇 업로더의 OAuth 토큰은 운영자가 기기에서 삭제하거나 Google 계정 권한을 취소할 때까지 운영자의
                개인 기기에만 있습니다.
              </li>
              <li>
                업로드된 영상은 운영자의 YouTube 채널에 남습니다. 공개 범위와 삭제는 YouTube에서 운영자가 관리합니다.
              </li>
            </ul>
          </section>

          <section className="space-y-4" aria-labelledby="rights">
            <h2 id="rights" className="text-xl font-extrabold text-gray-900">
              4. 이용자의 권리
            </h2>
            <p>
              이용자는 관련 법령에 따라 자신의 개인정보 열람, 정정, 삭제, 처리 정지를 요청할 수 있습니다. 요청은
              아래 이메일로 보내 주시면 됩니다.
            </p>
            <p>
              레시피 사이트는 이용자를 식별하는 정보를 서버에 두지 않습니다. 브라우저에 남은 찜과 이용 기록은
              이용자가 직접 지울 수 있습니다. Google Analytics 쿠키는 브라우저 설정에서 차단할 수 있습니다.
            </p>
            <p>
              왓잇 업로더가 다루는 Google 계정은 운영자 본인의 계정입니다. 권한 철회는{' '}
              <ExternalLink href="https://myaccount.google.com/permissions">
                Google 계정 권한 페이지
              </ExternalLink>
              에서 할 수 있습니다.
            </p>
          </section>

          <section className="space-y-4" aria-labelledby="changes">
            <h2 id="changes" className="text-xl font-extrabold text-gray-900">
              5. 방침의 변경
            </h2>
            <p>
              서비스 내용이나 관련 법령이 바뀌면 이 페이지의 방침을 수정합니다. 변경 내용은 이 페이지에 게시하고
              시행일을 함께 바꿉니다. 별도의 시행일을 적지 않으면 게시한 날부터 적용됩니다.
            </p>
          </section>

          <section className="space-y-3" aria-labelledby="contact">
            <h2 id="contact" className="text-xl font-extrabold text-gray-900">
              6. 문의
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>서비스: 왓잇 (watteat.shop)</li>
              <li>개인정보 관련 연락처: 왓잇(watteat.shop) 운영자</li>
              <li>
                이메일:{' '}
                <a
                  className="font-semibold text-red-700 underline underline-offset-2"
                  href="mailto:lollinsegong@gmail.com"
                >
                  lollinsegong@gmail.com
                </a>
              </li>
              <li>
                홈페이지: <ExternalLink href="https://watteat.shop">https://watteat.shop</ExternalLink>
              </li>
            </ul>
          </section>
        </div>
      </article>
    </PrivacyPageShell>
  );
}
