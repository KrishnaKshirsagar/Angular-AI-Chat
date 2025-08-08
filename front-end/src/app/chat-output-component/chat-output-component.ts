import { Component, Input } from '@angular/core';
import { MarkdownModule } from 'ngx-markdown';
import { MonacoEditorModule } from 'ngx-monaco-editor';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-chat-output',
  templateUrl: './chat-output-component.html',
  styleUrls: ['./chat-output-component.scss'],
  imports: [FormsModule, MarkdownModule, MonacoEditorModule],
})
export class ChatOutputComponent {
  @Input() content = '';

  editorOptions = {
    theme: 'vs-dark',
    language: 'javascript',
    readOnly: true,
  };

  get code(): string {
    return this.extractCode();
  }

  isCodeBlock(): boolean {
    return this.content.trim().startsWith('```');
  }

  extractCode(): string {
    return this.content
      .replace(/```(\w+)?/, '')
      .replace(/```$/, '')
      .trim();
  }
}
