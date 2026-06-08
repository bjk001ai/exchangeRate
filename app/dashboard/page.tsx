import RateChart from "@/components/ui/rate-chart";
import { RateTrendItem } from "@/types";

// Next.js에게 이 페이지는 1시간(3600초)마다 캐시를 갱신하라고 명시 (서버 부하 감소 & 무료 티어 절약)
export const revalidate = 3600; 

async function getRateTrends(currency: string): Promise<RateTrendItem[]> {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "https://your-fastapi-render.com";
  const res = await fetch(`${backendUrl}/api/v1/rates/trend/${currency}`, {
    next: { revalidate: 3600 }
  });
  
  if (!res.ok) return [];
  const data = await res.json();
  return data.trends;
}

export default async function DashboardPage() {
  // 두 통화의 데이터를 병렬(Parallel)로 빠르게 가져옴
  const [jpyData, krwData] = await Promise.all([
    getRateTrends("JPY"),
    getRateTrends("KRW"),
  ]);

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-950 dark:text-white">금융 스마트 대시보드</h1>
          <p className="text-slate-500 mt-1">최신 트렌드 환율 및 매수 적기 타이밍 안내</p>
        </header>

        {/* Bento Grid 레이아웃 배치 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <RateChart currency="JPY" data={jpyData} />
          <RateChart currency="KRW" data={krwData} />
        </div>
        
        {/* 수익화 영역 (Phase 2: 제휴 마케팅 배너 삽입 부) */}
        <div className="mt-8 p-6 bg-gradient-to-r from-teal-500 to-emerald-600 rounded-2xl text-white shadow-md">
          <h4 className="text-lg font-bold">✈️ 엔화가 전일 대비 저렴해졌습니다!</h4>
          <p className="text-sm text-teal-50 호응 촉진 mt-1">
            지금 환전하고 아고다 특가로 오사카 인기 호텔을 예약해 보세요.
          </p>
          <a 
            href="https://your-agoda-affiliate-link.com" 
            target="_blank" 
            className="inline-block mt-4 bg-white text-teal-700 font-semibold px-4 py-2 rounded-xl text-xs hover:bg-teal-50 transition-colors"
          >
            추천 호텔 보러가기 →
          </a>
        </div>
      </div>
    </main>
  );
}