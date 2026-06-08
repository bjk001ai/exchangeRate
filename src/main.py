from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
import httpx
import psycopg2
from psycopg2.extras import RealDictCursor
import os

app = FastAPI(title="Trendy Finance API Pipeline", version="2026.1.0")

# 프론트엔드(Vercel)와의 연동을 위한 CORS 보안 해제 설정
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 운영 배포 시에는 본인의 Vercel 도메인으로 압축 필수
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Supabase 연결 정보 관리 (환경 변수 적용)
SUPABASE_DB_URL = os.getenv("DATABASE_URL", "postgresql://postgres:your-password@db.supabase.co:5432/postgres")

def get_db_connection():
    return psycopg2.connect(SUPABASE_DB_URL, cursor_factory=RealDictCursor)

@app.get("/")
def read_root():
    return {"message": "Trendy Finance API Pipeline is Running!"}

async def fetch_and_save_rates():
    """무료 API에서 환율을 비동기로 수집하여 Supabase PostgreSQL에 저장하는 파이프라인"""
    api_url = "https://open.er-api.com/v6/latest/USD"
    async with httpx.AsyncClient() as client:
        response = await client.get(api_url)
        if response.status_code != 200:
            return False
        data = response.json()
        
    rates = data.get("rates", {})
    target_currencies = ["KRW", "JPY", "EUR", "CNY"]  # 추적할 주요 통화 리스트
    
    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        for currency in target_currencies:
            if currency in rates:
                # 당일 데이터가 존재하면 Upsert(업데이트), 없으면 Insert 처리하여 중복 데이터 방지
                cursor.execute(
                    """
                    INSERT INTO exchange_rates (base_currency, target_currency, rate)
                    VALUES ('USD', %s, %s)
                    ON CONFLICT (target_currency, (recorded_at::date)) 
                    DO UPDATE SET rate = EXCLUDED.rate;
                    """,
                    (currency, rates[currency])
                )
        conn.commit()
    except Exception as e:
        conn.rollback()
        print(f"Data ingestion failed: {e}")
    finally:
        cursor.close()
        conn.close()

@app.post("/api/v1/rates/collect", status_code=202)
async def trigger_rate_collection(background_tasks: BackgroundTasks):
    """Render 무료 서버의 타임아웃 제한을 회피하기 위해 백그라운드 태스크로 데이터 크롤링"""
    background_tasks.add_task(fetch_and_save_rates)
    return {"status": "In progress", "message": "Exchange rate pipeline triggered."}

@app.get("/api/v1/rates/trend/{currency}")
async def get_currency_trend(currency: str):
    """프론트엔드 대시보드(Recharts 그래프 컴포넌트)에 제공할 30일 시계열 데이터 API"""
    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute(
            """
            SELECT to_char(recorded_at, 'YYYY-MM-DD') as date, rate 
            FROM exchange_rates 
            WHERE target_currency = %s 
            ORDER BY recorded_at ASC 
            LIMIT 30;
            """,
            (currency.upper(),)
        )
        trends = cursor.fetchall()
        if not trends:
            raise HTTPException(status_code=404, detail="Currency data not found")
        return {"currency": currency.upper(), "trends": trends}
    finally:
        cursor.close()
        conn.close()