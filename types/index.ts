export interface RateTrendItem {
    date: string; // YYYY-MM-DD
    rate: number;
}

export interface ChartComponentProps {
    currency: string;
    data: RateTrendItem[];
}