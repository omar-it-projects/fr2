import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OllamaService {
  constructor(private http: HttpClient) {}

  ask(prompt: string): Observable<any> {
    const body = {
      model: 'qwen3:1.7b',
      prompt: prompt,
      max_tokens: 50
    };
    return this.http.post('/api', body);
  }
}
