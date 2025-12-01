import React from 'react';
import { BlogIdea } from '../types';

interface BlogIdeaCardProps {
  idea: BlogIdea;
}

/**
 * BlogIdeaCard component displays a single blog post idea in a card format.
 * It shows the title, description, and relevant keywords.
 */
const BlogIdeaCard: React.FC<BlogIdeaCardProps> = ({ idea }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-indigo-500 hover:shadow-lg transition-shadow duration-300">
      <h3 className="text-xl font-semibold text-indigo-800 mb-2">{idea.title}</h3>
      <p className="text-gray-700 mb-4 text-justify">{idea.description}</p>
      <div className="flex flex-wrap gap-2">
        {idea.keywords.map((keyword, index) => (
          <span
            key={index}
            className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium"
          >
            {keyword}
          </span>
        ))}
      </div>
    </div>
  );
};

export default BlogIdeaCard;
