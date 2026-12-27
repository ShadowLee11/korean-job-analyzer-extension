import React, { useState } from 'react';
import Head from 'next/head';
import { analyzeJobText, JobAnalysisResult } from '../lib/parser';

export default function Home() {
  const [inputUrl, setInputUrl] = useState('');
  const [rawText, setRawText] = useState('');
  const [analysis, setAnalysis] = useState<JobAnalysisResult | null>(null);

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    const result = analyzeJobText(rawText, '직접 입력 공고', '미분류 기업', inputUrl);
    setAnalysis(result);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f3f4f6', fontFamily: 'sans-serif', padding: '24px' }}>
      <Head>
        <title>Korean Job Analyzer - Local First Tool</title>
      </Head>
      <main style={{ maxWidth: '800px', margin: '0 auto', background: 'white', padding: '32px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
        <h1 style={{ color: '#1f2937', fontSize: '24px', marginBottom: '8px' }}>🇰🇷 Korean Job Analyzer</h1>
        <p style={{ color: '#4b5563', marginBottom: '24px' }}>
          사람인, 원티드, 잡코리아 등 한국 채용 공고를 로컬에서 분석하여 기술 스택, 자격요건, 연봉 정보를 추출합니다.
        </p>

        <form onSubmit={handleAnalyze} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: '4px', fontSize: '14px' }}>공고 URL (선택)</label>
            <input 
              type="text" 
              value={inputUrl} 
              onChange={e => setInputUrl(e.target.value)} 
              placeholder="https://www.wanted.co.kr/wd/..." 
              style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #d1d5db' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: '4px', fontSize: '14px' }}>공고 본문 내용 텍스트</label>
            <textarea 
              rows={8}
              value={rawText}
              onChange={e => setRawText(e.target.value)}
              placeholder="채용 공고 본문 내용을 복사해서 붙여넣으세요..."
              style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #d1d5db' }}
            />
          </div>

          <button 
            type="submit"
            style={{ background: '#2563eb', color: 'white', padding: '10px 16px', borderRadius: '6px', border: 'none', fontWeight: 600, cursor: 'pointer' }}
          >
            공고 분석 실행
          </button>
        </form>

        {analysis && (
          <div style={{ marginTop: '32px', background: '#f9fafb', padding: '20px', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
            <h2 style={{ fontSize: '18px', color: '#111827', marginTop: 0 }}>📊 분석 결과</h2>
            <p><strong>플랫폼:</strong> {analysis.platform.toUpperCase()}</p>
            <p><strong>경력 조건:</strong> {analysis.experienceLevel}</p>
            <p><strong>추정 연봉:</strong> {analysis.salaryEstimated}</p>
            <p><strong>감지된 기술 스택:</strong></p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
              {analysis.techStack.length > 0 ? analysis.techStack.map(tech => (
                <span key={tech} style={{ background: '#e0e7ff', color: '#3730a3', padding: '2px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 500 }}>
                  {tech}
                </span>
              )) : <span>감지된 기술 스택 없음</span>}
            </div>
            <p><strong>핵심 요건:</strong></p>
            <ul style={{ paddingLeft: '20px', margin: 0 }}>
              {analysis.requirements.map((req, idx) => (
                <li key={idx} style={{ fontSize: '14px', color: '#374151', marginBottom: '4px' }}>{req}</li>
              ))}
            </ul>
          </div>
        )}
      </main>
    </div>
  );
}
