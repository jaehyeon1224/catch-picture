import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

export async function analyzeDrawing(imageDataUrl: string): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    
    // base64 데이터에서 헤더 제거
    const base64Data = imageDataUrl.split(',')[1];
    
    const imagePart = {
      inlineData: {
        data: base64Data,
        mimeType: 'image/png',
      },
    };

    const prompt = `이 그림이 무엇을 그린 것인지 한 단어로 간단히 대답해주세요. 한글로 답변하고, 설명 없이 단어만 답변해주세요.`;

    const result = await model.generateContent([prompt, imagePart]);
    const response = await result.response;
    const text = response.text();
    
    return text.trim();
  } catch (error) {
    console.error('Gemini API 오류:', error);
    throw new Error('그림 분석 중 오류가 발생했습니다.');
  }
}

export async function detectTextInImage(imageDataUrl: string): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    
    // base64 데이터에서 헤더 제거
    const base64Data = imageDataUrl.split(',')[1];
    
    const imagePart = {
      inlineData: {
        data: base64Data,
        mimeType: 'image/png',
      },
    };

    const prompt = `이 이미지에 텍스트나 글자가 있다면 그 내용을 정확히 추출해주세요. 만약 그림만 있고 텍스트가 없다면 "없음"이라고 답변해주세요. 텍스트만 추출하고 다른 설명은 하지 마세요.`;

    const result = await model.generateContent([prompt, imagePart]);
    const response = await result.response;
    const text = response.text();
    
    return text.trim();
  } catch (error) {
    console.error('텍스트 감지 오류:', error);
    return '없음';
  }
}
