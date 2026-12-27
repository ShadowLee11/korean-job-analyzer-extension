import { analyzeJobText } from '../parser';

describe('analyzeJobText', () => {
  it('correctly extracts tech stack and experience from sample job posting text', () => {
    const sampleText = `
      [백엔드 개발자 채용]
      담당업무:
      - Node.js 및 Spring Boot 기반 API 서버 개발
      - MySQL 및 Redis 관리
      자격요건:
      - 경력 3년 이상 필수
      - TypeScript 및 Docker 경험자 우대
      연봉: 5,000만원 ~ 7,000만원 협의 가능
    `;

    const result = analyzeJobText(sampleText, '백엔드 개발자', '테크스타트업', 'https://www.wanted.co.kr/wd/12345');

    expect(result.platform).toBe('wanted');
    expect(result.company).toBe('테크스타트업');
    expect(result.title).toBe('백엔드 개발자');
    expect(result.techStack).toContain('Node.js');
    expect(result.techStack).toContain('Spring Boot');
    expect(result.techStack).toContain('TypeScript');
    expect(result.techStack).toContain('Docker');
    expect(result.techStack).toContain('MySQL');
    expect(result.techStack).toContain('Redis');
    expect(result.experienceLevel).toContain('경력');
    expect(result.salaryEstimated).toContain('5,000만원');
  });
});
