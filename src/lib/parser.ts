export interface JobAnalysisResult {
  title: string;
  company: string;
  platform: 'saramin' | 'wanted' | 'jobkorea' | 'unknown';
  techStack: string[];
  experienceLevel: string;
  salaryEstimated: string;
  requirements: string[];
  summary: string;
}

const TECH_KEYWORDS = [
  'React', 'Vue', 'Next.js', 'TypeScript', 'JavaScript', 'Node.js', 'Python',
  'Java', 'Spring', 'Spring Boot', 'Go', 'Docker', 'Kubernetes', 'AWS',
  'MySQL', 'PostgreSQL', 'Redis', 'MongoDB', 'GraphQL', 'REST API', 'Swift', 'Kotlin'
];

export function analyzeJobText(text: string, titleHint = '', companyHint = '', url = ''): JobAnalysisResult {
  const lowerText = text.toLowerCase();
  
  // Detect platform
  let platform: JobAnalysisResult['platform'] = 'unknown';
  if (url.includes('saramin.co.kr')) platform = 'saramin';
  else if (url.includes('wanted.co.kr')) platform = 'wanted';
  else if (url.includes('jobkorea.co.kr')) platform = 'jobkorea';

  // Extract tech stack
  const foundTech = TECH_KEYWORDS.filter(tech => {
    const regex = new RegExp(`\\b${tech.replace('.', '\\.')}\\b`, 'i');
    return regex.test(text);
  });

  // Extract experience level
  let experienceLevel = '신입/경력 무관';
  if (/신입/i.test(text) && !/경력/i.test(text)) {
    experienceLevel = '신입';
  } else if (/경력/i.test(text)) {
    const match = text.match(/경력\s*([\d~]+년)/);
    experienceLevel = match ? `경력 (${match[1]})` : '경력';
  }

  // Estimate salary / extract salary mentions
  let salaryEstimated = '회사 내규에 따름';
  const salaryMatch = text.match(/([\d,]+\s*만?원|\b연봉\s*[\d,]+)/);
  if (salaryMatch) {
    salaryEstimated = salaryMatch[0].trim();
  }

  // Extract requirements (sentences containing 자격요건 or 우대사항 or 필수)
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
  const requirements = lines.filter(line => 
    line.includes('자격') || line.includes('요건') || line.includes('필수') || line.includes('우대')
  ).slice(0, 5);

  if (requirements.length === 0) {
    requirements.push('공고 본문을 확인해주세요.');
  }

  return {
    title: titleHint || '제목 미추출 공고',
    company: companyHint || '기업명 미추출',
    platform,
    techStack: Array.from(new Set(foundTech)),
    experienceLevel,
    salaryEstimated,
    requirements,
    summary: `이 공고는 ${platform.toUpperCase()} 플랫폼 기반이며, ${foundTech.length ? foundTech.join(', ') + ' 기술 스택' : '기술 스택 정보'}이(가) 감지되었습니다.`
  };
}
