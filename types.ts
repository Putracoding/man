
import React from 'react';

export interface WebsiteTemplate {
  id: string;
  title: string;
  category: string;
  price: number;
  icon: React.ReactNode;
  color: string;
  description: string;
  features: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
