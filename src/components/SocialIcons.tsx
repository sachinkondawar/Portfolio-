import React from 'react';
import { Github, Linkedin, Code2, Terminal } from 'lucide-react';
import type { SocialLink } from '../types/portfolio';

export const SocialIconSvg: React.FC<{ id: SocialLink['id']; className?: string }> = ({
  id,
  className = 'h-4 w-4',
}) => {
  switch (id) {
    case 'github':
      return <Github className={className} />;
    case 'linkedin':
      return <Linkedin className={className} />;
    case 'leetcode':
      return <Code2 className={className} />;
    case 'geeksforgeeks':
      return <Terminal className={className} />;
  }
};
