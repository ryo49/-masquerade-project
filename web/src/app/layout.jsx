import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      cacheTime: 1000 * 60 * 30, // 30 minutes
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export const metadata = {
  title: {
    default:
      "MASQUERADE（マスカレード）| 小松市のキャバクラ・ガールズバー・飲み屋・ポケバラ",
    template: "%s | MASQUERADE（マスカレード）小松市",
  },
  description:
    "小松市のキャバクラ・ガールズバー「MASQUERADE（マスカレード）」。小松駅徒歩8分、上質な空間で心のこもったサービスを提供。マスカレードは飲み屋・ポケバラをお探しの方にも最適。20:00-0:00営業。ご予約はお電話で。",
  keywords:
    "キャバクラ,ガールズバー,小松,小松市,クラブ,ラウンジ,スナック,夜,飲み屋,接客,女性スタッフ,カラオケ,小松夜店,石川県,北陸,MASQUERADE,マスカレード,masquerade,ポケバラ,ナイトクラブ,バー,小松夜遊び,小松飲み屋,小松ポケバラ,小松駅マスカレード,マスカレード小松,小松市マスカレード,石川県マスカレード,小松駅マスカレード",
  openGraph: {
    title:
      "MASQUERADE（マスカレード）| 小松市のキャバクラ・ガールズバー・飲み屋・ポケバラ",
    description:
      "小松市の上質なキャバクラ・ガールズバー。マスカレード（MASQUERADE）は厳選された女性スタッフが心のこもったおもてなしでお迎えします。小松市で飲み屋・ポケバラをお探しの方にも最適な空間です。",
    url: "https://masquerade.created.app",
    siteName: "MASQUERADE（マスカレード）",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MASQUERADE マスカレード 小松市のキャバクラ・ガールズバー・飲み屋・ポケバラ",
      },
    ],
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "MASQUERADE（マスカレード）| 小松市のキャバクラ・ガールズバー・飲み屋・ポケバラ",
    description:
      "小松市の上質なキャバクラ・ガールズバー。マスカレード（MASQUERADE）が心のこもったおもてなしでお迎えします。小松市で飲み屋・ポケバラをお探しの方にも。",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://masquerade.created.app",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "TTrbdMB5RHdJyAKEmCSfPpNqK4YE-VKfifDhj-S0UWE",
  },
};

/**
 * ルートレイアウト（コンテンツ用）。
 * ※ ドキュメントの <html>/<body> は root.tsx の Layout が担当するため、
 *    ここでは body 内の中身（Provider + children）だけ返す。
 *    <head> にあったメタ・スクリプトはタスク2で root.tsx に移す想定。
 */
export default function RootLayout({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
