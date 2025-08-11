import axios from 'axios';
import { Message } from '../types';

export interface AIServiceConfig {
  apiKey?: string;
}

export class AIService {
  private config: AIServiceConfig;

  constructor(config: AIServiceConfig = {}) {
    this.config = config;
  }

  async sendMessage(messages: Message[]): Promise<string> {
    if (!this.config.apiKey) {
      return "Please add your OpenAI API key in the .env file to start chatting with ChatGPT!";
    }

    try {
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-3.5-turbo',
          messages: messages.map(msg => ({
            role: msg.role,
            content: msg.content
          })),
          max_tokens: 1000,
          temperature: 0.7
        },
        {
          headers: {
            'Authorization': `Bearer ${this.config.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data.choices && response.data.choices.length > 0) {
        return response.data.choices[0].message.content;
      } else {
        throw new Error('No response from OpenAI');
      }
    } catch (error: any) {
      if (error.response?.status === 401) {
        return "Invalid API key. Please check your OpenAI API key in the .env file.";
      } else if (error.response?.status === 429) {
        return "Rate limit exceeded. Please try again later or check your OpenAI account credits.";
      } else if (error.response?.status === 400) {
        return "Invalid request. Please check your message and try again.";
      } else {
        return "Error connecting to ChatGPT. Please check your internet connection and try again.";
      }
    }
  }

  updateConfig(config: Partial<AIServiceConfig>) {
    this.config = { ...this.config, ...config };
  }

  hasApiKey(): boolean {
    return !!this.config.apiKey;
  }
}

export const aiService = new AIService();
