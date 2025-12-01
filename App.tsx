import React, { useState, useCallback } from 'react';
import { generateBlogIdeas } from './services/geminiService';
import { BlogIdea } from './types';
import Header from './components/Header';
import BlogIdeaCard from './components/BlogIdeaCard';
import LoadingSpinner from './components/LoadingSpinner';

/**
 * App component serves as the main container for the Blog Post Idea Generator application.
 * It manages the state for the business type input, generated blog ideas, loading status,
 * and any errors that occur during the API call.
 */
const App: React.FC = () => {
  const [businessType, setBusinessType] = useState<string>('');
  const [blogIdeas, setBlogIdeas] = useState<BlogIdea[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Handles the generation of blog ideas.
   * This function is memoized using useCallback to prevent unnecessary re-renders.
   */
  const handleGenerateIdeas = useCallback(async () => {
    if (!businessType.trim()) {
      setError('Please enter a business type to generate ideas.');
      setBlogIdeas([]);
      return;
    }

    setIsLoading(true);
    setError(null); // Clear previous errors
    setBlogIdeas([]); // Clear previous ideas

    try {
      const ideas = await generateBlogIdeas(businessType);
      setBlogIdeas(ideas);
    } catch (err) {
      console.error('Failed to generate blog ideas:', err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [businessType]); // Only re-create if businessType changes

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Header />

      <main className="flex-grow container mx-auto p-4 md:p-8 flex flex-col items-center">
        <section className="w-full max-w-2xl text-center mb-8">
          <p className="text-lg text-gray-700 leading-relaxed">
            Struggling for blog post inspiration? Simply tell us your business type, and we'll generate fresh content ideas to help you connect with your audience and grow your online presence.
          </p>
        </section>

        <section className="flex-grow w-full max-w-4xl grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mb-24"> {/* Added mb-24 to prevent content overlap with sticky footer */}
          {isLoading && <div className="md:col-span-2 lg:col-span-3"><LoadingSpinner /></div>}

          {error && (
            <div className="md:col-span-2 lg:col-span-3 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          {!isLoading && !error && blogIdeas.length === 0 && (
            <div className="md:col-span-2 lg:col-span-3 text-center text-gray-500 py-12">
              <p className="text-xl">No blog ideas generated yet. Enter your business type below!</p>
              <img
                src="https://picsum.photos/400/250?random=1"
                alt="Placeholder for ideas"
                className="mx-auto mt-6 rounded-lg shadow-md"
              />
            </div>
          )}

          {blogIdeas.map((idea, index) => (
            <BlogIdeaCard key={index} idea={idea} />
          ))}
        </section>
      </main>

      {/* Sticky footer for input and button */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white p-4 md:p-6 shadow-lg border-t-2 border-indigo-500 z-10">
        <div className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-4 items-center">
          <input
            type="text"
            className="flex-grow p-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 text-gray-800 text-base shadow-sm w-full sm:w-auto"
            placeholder="e.g., Organic Coffee Shop, Pet Grooming, Tech Consulting"
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value)}
            disabled={isLoading}
          />
          <button
            onClick={handleGenerateIdeas}
            className="w-full sm:w-auto px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isLoading || !businessType.trim()}
          >
            {isLoading ? 'Generating...' : 'Generate Ideas'}
          </button>
        </div>
      </footer>
    </div>
  );
};

export default App;
