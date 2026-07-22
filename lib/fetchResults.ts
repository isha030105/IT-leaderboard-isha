import axios from 'axios';
import * as cheerio from 'cheerio';
import pLimit from 'p-limit';
import { Student } from '../types/student';

const BASE_URL = 'https://www.exam.ranchiuniversity.co.in/fetch/student/result';
const CONCURRENCY_LIMIT = 5;

const IT_BATCH_ROLL_NUMBERS = [
  '22BS62300635', '22BS62300648', '22BS62300654', '22BS62300664', '22BS62300671',
  '22BS62300683', '22BS62300685', '22BS62300687', '22BS62300688', '22BS62300695',
  '22BS62300697', '22BS62300713', '23BS62300464', '23BS62300465', '23BS62300466',
  '23BS62300469', '23BS62300470', '23BS62300471', '23BS62300472', '23BS62300474',
  '23BS62300475', '23BS62300476', '23BS62300477', '23BS62300478', '23BS62300479',
  '23BS62300480', '23BS62300481', '23BS62300482', '23BS62300483', '23BS62300484',
  '23BS62300486', '23BS62300487', '23BS62300488', '23BS62300491', '23BS62300493',
  '23BS62300494', '23BS62300495', '23BS62300496', '23BS62300498', '23BS62300500',
  '23BS62300501', '23BS62300502', '23BS62300503', '23BS62300504', '23BS62300505',
  '23BS62300506', '23BS62300507', '23BS62300509', '23BS62300510', '23BS62300511',
  '23BS62300512', '23BS62300513', '23BS62300514', '23BS62300515', '23BS62300516',
  '23BS62300517', '23BS62300518', '23BS62300519', '23BS62300520', '23BS62300521',
  '23BS62300522', '23BS62300524', '23BS62300525', '23BS62300526', '23BS62300463',
  '23BS62300467', '23BS62300473', '23BS62300485', '23BS62300489', '23BS62300492',
  '23BS62300499', '23BS62300523'
];

const cache: Record<number, { data: Student[]; timestamp: number }> = {};
const CACHE_DURATION_MS = 10 * 60 * 1000; 

async function fetchStudentResult(rollNo: string, semester: number): Promise<Student | null> {
  try {
    const url = `${BASE_URL}?course=UG&rollno=${rollNo}&semester=${semester}&stream=Science`;
    const response = await axios.get(url, { timeout: 10000 });

    const contentTypeHeader = response.headers['content-type'];
    const contentType = typeof contentTypeHeader === 'string' ? contentTypeHeader : '';
    
    let name = '';
    let cgpa: number | null = null;
    let found = false;

    if (contentType.includes('application/json')) {
      const respData = response.data;
      
      let studentObj = respData;
      if (respData.result && Array.isArray(respData.result) && respData.result.length > 0) {
        studentObj = respData.result[0];
      }
      
      if (studentObj && typeof studentObj === 'object') {
        name = studentObj.sname || studentObj.name || studentObj.studentName || studentObj.StudentName || '';
        cgpa = parseFloat(studentObj.semsgpa || studentObj.cgpa || studentObj.CGPA || '0');
        if (name) found = true;
      }
    } else {
      const $ = cheerio.load(response.data);
      
      const allText = $('body').text().replace(/\s+/g, ' ');
      const nameMatch = response.data.match(/Name\s*:\s*([^<]+)/i) || 
                        allText.match(/(?:Student Name|Name)[:\s]*([a-zA-Z\s]+?)(?:Father|Mother|Course|Roll|Reg)/i);
      
      if (nameMatch && nameMatch[1]) {
        name = nameMatch[1].trim();
        found = true;
      } else {
        
        $('td, th').each((i, el) => {
          const text = $(el).text().trim();
          if (text.toLowerCase().includes('name') && !name) {
            const nextTd = $(el).next().text().trim();
            if (nextTd) {
              name = nextTd;
              found = true;
            }
          }
        });
      }

        
      const cgpaMatch = response.data.match(/(?:CGPA|SGPA)\s*:\s*([0-9.]+)/i) || 
                        allText.match(/(?:SGPA|CGPA)[:\s]*([0-9.]+)/i);
      if (cgpaMatch && cgpaMatch[1]) {
        cgpa = parseFloat(cgpaMatch[1]);
      } else {
        $('td, th').each((i, el) => {
          const text = $(el).text().trim();
          if ((text.toLowerCase() === 'sgpa' || text.toLowerCase() === 'cgpa') && cgpa === null) {
            const nextTd = $(el).next().text().trim();
            if (nextTd && !isNaN(parseFloat(nextTd))) {
              cgpa = parseFloat(nextTd);
            }
          }
        });
      }
    }

    if (!found || !name || cgpa === null || isNaN(cgpa)) {
      return null;
    }

    return {
      rollNo,
      name,
      cgpa,
      semester
    };
  } catch (error) {
    
    return null;
  }
}

export async function getITBatchResults(semester: number): Promise<Student[]> {
  const now = Date.now();
  if (cache[semester] && (now - cache[semester].timestamp) < CACHE_DURATION_MS) {
    return cache[semester].data;
  }

  const rollNumbers = IT_BATCH_ROLL_NUMBERS;

  const limit = pLimit(CONCURRENCY_LIMIT);
  
  const promises = rollNumbers.map(rollNo => 
    limit(() => fetchStudentResult(rollNo, semester))
  );

  const results = await Promise.allSettled(promises);
  const students: Student[] = [];

  for (const result of results) {
    if (result.status === 'fulfilled' && result.value) {
      students.push(result.value);
    }
  }

  // Sort by highest CGPA first
  students.sort((a, b) => b.cgpa - a.cgpa);

  cache[semester] = {
    data: students,
    timestamp: now
  };

  return students;
}
