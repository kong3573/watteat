import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MENUS_DATA } from '@/data/menus';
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
  return MENUS_DATA.map((menu) => ({
    id: menu.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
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
