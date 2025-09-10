
export enum ToolCategory {
  WEB = 'Web Tools',
  DEV = 'Dev Tools',
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  icon: JSX.Element;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model' | 'system';
  text: string;
}
