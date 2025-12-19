import { GoogleGenerativeAI } from "@google/generative-ai";

export class GeminiService {
  private genAI: GoogleGenerativeAI;
  private availableModel: string | null = null;

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY não configurada');
    }
    this.genAI = new GoogleGenerativeAI(apiKey);
  }

  private async findAvailableModel(): Promise<string> {
    if (this.availableModel) {
      return this.availableModel;
    }

    try {
      const url = `https://generativelanguage.googleapis.com/v1/models?key=${process.env.GEMINI_API_KEY}`;
      const response = await fetch(url);
      
      if (response.ok) {
        const data:any = await response.json();
        const models = data.models || [];
        
        for (const model of models) {
          if (model.supportedGenerationMethods?.includes('generateContent')) {
            const modelName = model.name.replace('models/', '');
            this.availableModel = modelName;
            return modelName;
          }
        }
      }
    } catch (error) {
      new Error('Error ao conectar SDK');
    }

    this.availableModel = "gemini-1.5-flash";
    return this.availableModel;
  }

  async sendMessage(prompt: string): Promise<string> {
    let modelName = await this.findAvailableModel();
    const modelsToTry = [modelName, "gemini-1.5-flash", "gemini-1.5-pro", "gemini-pro"];
    
    let lastError: any = null;
    
    for (const tryModel of modelsToTry) {
      try {
        const model = this.genAI.getGenerativeModel({ model: tryModel });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        
        if (tryModel !== this.availableModel) {
          this.availableModel = tryModel;
        }
        
        return text;
      } catch (error: any) {
        lastError = error;
        continue;
      }
    }
    
    throw lastError || new Error('Nenhum modelo funcionou');
  }
}
