import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ChatOutputComponent } from '../chat-output-component/chat-output-component';
import { AiService } from '../services/ai-service';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-chat',
  templateUrl: './chat-component.html',
  styleUrls: ['./chat-component.scss'],
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    ChatOutputComponent,
    CommonModule,
  ],
})
export class ChatComponent {
  userInput = '';
  messages: { role: string; content: string }[] = [];

  constructor(private ai: AiService) {}

  handleEnter(event: Event): void {
    const keyboardEvent = event as KeyboardEvent;
    if (!keyboardEvent.shiftKey) {
      keyboardEvent.preventDefault(); // Prevent new line
      this.sendMessage();
    }
  }

  sendMessage() {
    if (!this.userInput.trim()) return;

    const input = this.userInput;
    this.messages.push({ role: 'user', content: input });
    this.userInput = '';

    this.ai.getResponse(input).subscribe((res: any) => {
      this.messages.push({ role: 'assistant', content: res });
    });
  }
}
