import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AiService {
  private readonly API_URL = 'https://openrouter.ai/api/v1/chat/completions';

  constructor(private http: HttpClient) {}

  getResponse(prompt: string) {
    const headers = new HttpHeaders({
      Authorization:
        'Bearer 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',
      'Content-Type': 'application/json',
    });

    const body = {
      model: 'openai/gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
    };

    return this.http
      .post<any>(this.API_URL, body, { headers })
      .pipe(map((res) => res.choices[0]?.message?.content || 'No response'));
  }
}
