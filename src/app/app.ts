import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent {
  messages = [
    { role: 'assistant', content: 'Bonjour ! Je suis <strong>Nexus</strong>, ton agent IA d\'entreprise.<br><br>Je connais tous les documents que tu as placés dans le dossier <code>data/</code> du backend.<br><br>Pose-moi une question !' }
  ];
  loading = false;

  constructor(private http: HttpClient) {}

  send(questionText: string) {
    if (!questionText?.trim() || this.loading) return;

    this.messages.push({ role: 'user', content: questionText });
    this.loading = true;

    this.http.post<any>('/api/ask', { question: questionText }).subscribe({
      next: (res: any) => {
        this.messages.push({
          role: 'assistant',
          content: (res?.reponse || res || 'Pas de réponse').replace(/\n/g, '<br>')
        });
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur backend :', err);
        this.messages.push({
          role: 'assistant',
          content: 'Erreur temporaire, je réessaie dans 2 secondes...'
        });
        this.loading = false;
      }
    });
  }
}