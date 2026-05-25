import OpenAI from 'openai';

export const mimo = new OpenAI({
  apiKey: process.env.MIMO_API_KEY || 'aa406b5cad694aea9772f883fe759eadb71b55ffc811db971863cc8d0804ceda',
  baseURL: process.env.MIMO_BASE_URL || 'http://100.91.112.121:8317/v1',
});

export const MIMO_MODEL = process.env.MIMO_MODEL || 'Mimo-V2.5-Pro';
