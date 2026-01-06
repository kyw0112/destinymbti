
export interface AnalysisData {
    title: string;
    summary: string;
    love_style: string;
    wealth_luck: string;
    solution: string;
}

export interface FortuneMaster {
    id: string; // uuid
    ilju: string; // e.g., '갑자'
    mbti: string; // e.g., 'ENTJ'
    analysis_data: AnalysisData;
}
