import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MENUS_DATA } from '@/data/menus';
import { getCanonicalMenuId, MENU_ID_REDIRECTS } from '@/data/menuRedirects';
import { MenuDetailView } from '@/components/MenuDetailView';
import { buildRecipeGuide } from '@/lib/recipeGuide';
import {
  absoluteUrl,
  menuDocumentTitle,
  menuMetaDescription,
  recipeCuisine,
  recipeDatePublished,
  recipeYield,
  siteOrigin,
} from '@/lib/seo';

interface PageProps {
  params: Promise<{ id: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return [
    ...MENUS_DATA.map((menu) => ({
      id: menu.id,
    })),
    ...Object.keys(MENU_ID_REDIRECTS).map((id) => ({ id })),
  ];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const redirectTo = getCanonicalMenuId(id);
  if (redirectTo) {
    const target = MENUS_DATA.find((m) => m.id === redirectTo);
    return {
      title: target ? `${target.name} 레시피로 이동` : '레시피 페이지로 이동',
      robots: {
        index: false,
        follow: true,
      },
      alternates: {
        canonical: `/menu/${redirectTo}`,
      },
    };
  }

  const menu = MENUS_DATA.find((m) => m.id === id);

  if (!menu) {
    return {
      title: '메뉴를 찾을 수 없습니다',
    };
  }

  const title = menuDocumentTitle(menu);
  const description = menuMetaDescription(menu);

  return {
    title,
    description,
    keywords: [
      '왓잇',
      'watteat',
      menu.name,
      menu.coupangMealkitKeyword,
      menu.tvFeature ? menu.tvFeature.showName : '',
      '로켓프레시',
      '오늘뭐먹지',
      '간편요리',
      ...menu.tags,
    ].filter(Boolean),
    alternates: {
      canonical: `/menu/${menu.id}`,
    },
    openGraph: {
      type: 'article',
      siteName: '왓잇 (Watteat)',
      title,
      description,
      url: `/menu/${menu.id}`,
      images: [
        {
          url: absoluteUrl(menu.imageUrl),
          width: 800,
          height: 600,
          alt: `${menu.name} - 왓잇(Watteat)`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [absoluteUrl(menu.imageUrl)],
    },
  };
}

export default async function MenuDetailPage({ params }: PageProps) {
  const { id } = await params;
  const redirectTo = getCanonicalMenuId(id);
  if (redirectTo) {
    const targetPath = `/menu/${redirectTo}`;
    const target = MENUS_DATA.find((m) => m.id === redirectTo);
    return (
      <main className="min-h-screen bg-neutral-50 flex items-center justify-center px-4">
        <meta httpEquiv="refresh" content={`0;url=${targetPath}`} />
        <div className="max-w-md w-full bg-white rounded-3xl border border-gray-100 shadow-xl px-6 py-8 text-center space-y-3">
          <p className="text-xs font-bold tracking-wide text-amber-700">왓잇 (Watteat)</p>
          <h1 className="text-xl font-black text-gray-900">대표 레시피 페이지로 이동합니다</h1>
          <p className="text-sm text-gray-600 leading-6">
            같은 요리의 중복 페이지를 정리했습니다.
            {target ? ` ${target.name} 레시피로 이동합니다.` : ''}
          </p>
          <Link
            href={targetPath}
            className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-gray-900 text-white text-sm font-bold"
          >
            레시피 보기
          </Link>
        </div>
      </main>
    );
  }

  const menu = MENUS_DATA.find((m) => m.id === id);

  if (!menu) {
    notFound();
  }

  const baseUrl = siteOrigin();
  const pageUrl = `${baseUrl}/menu/${menu.id}`;
  const guide = buildRecipeGuide(menu);
  const published = recipeDatePublished(menu);

  const relatedMenus = MENUS_DATA.filter(
    (m) => m.category === menu.category && m.id !== menu.id
  ).slice(0, 3);

  const recipeJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: menu.name,
    image: [absoluteUrl(menu.imageUrl)],
    description: menu.description,
    url: pageUrl,
    inLanguage: 'ko-KR',
    author: {
      '@type': 'Organization',
      name: '왓잇 (Watteat)',
      url: baseUrl,
    },
    ...(published ? { datePublished: published } : {}),
    prepTime: `PT${Math.max(5, Math.round(menu.cookingTimeMinutes * 0.3))}M`,
    cookTime: `PT${menu.cookingTimeMinutes}M`,
    totalTime: `PT${menu.cookingTimeMinutes}M`,
    recipeYield: recipeYield(menu),
    recipeCategory: recipeCuisine(menu),
    recipeCuisine: recipeCuisine(menu),
    recipeIngredient: menu.ingredients.map((item) => `${item.name} ${item.amount}`),
    recipeInstructions: menu.simpleRecipe.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      text: step,
    })),
    ...(menu.caloriesApprox
      ? {
          nutrition: {
            '@type': 'NutritionInformation',
            calories: `${menu.caloriesApprox} calories`,
          },
        }
      : {}),
    keywords: ['왓잇', 'watteat', menu.name, ...menu.tags.map((tag) => tag.replace(/^#/, ''))].join(', '),
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  // Schema.org BreadcrumbList (탐색 경로 최적화)
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: '왓잇 홈',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: menu.name,
        item: pageUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(recipeJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <MenuDetailView menu={menu} relatedMenus={relatedMenus} />
    </>
  );
}
