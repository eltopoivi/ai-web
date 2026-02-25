import Markdown from 'react-markdown';
import content1 from './content1.md?raw';
import content2 from './content2.md?raw';
import content3 from './content3.md?raw';
import content4 from './content4.md?raw';
import content5 from './content5.md?raw';
import content6 from './content6.md?raw';

const fullContent = [content1, content2, content3, content4, content5, content6].join('\n\n');

export default function App() {
  return (
    <div className="min-h-screen bg-white text-black font-serif selection:bg-blue-200">
      <div className="max-w-[800px] mx-auto px-6 py-16 md:py-24">
        
        <header className="mb-16 border-b border-gray-200 pb-8">
          <h1 className="text-5xl md:text-7xl font-normal tracking-tight mb-6 leading-[1.1]">
            AI Tribes Synthesis
          </h1>
          <p className="text-xl md:text-2xl text-gray-800 leading-snug mb-6">
            Optimal Relationships and Configuration Architectures for Value Maximization in the Era of Intelligent Agents (2025-2028)
          </p>
          <p className="text-lg md:text-xl text-gray-600">
            Based on ai-2027.com, Citrini Research, Web4 AI, and Android Dreams
          </p>
        </header>

        <div className="prose prose-xl md:prose-2xl prose-stone max-w-none 
          prose-headings:font-serif prose-headings:font-normal prose-headings:text-black
          prose-h2:text-3xl md:prose-h2:text-4xl prose-h2:mt-16 prose-h2:mb-8
          prose-h3:text-2xl md:prose-h3:text-3xl prose-h3:mt-12 prose-h3:mb-6
          prose-h4:text-xl md:prose-h4:text-2xl prose-h4:mt-8 prose-h4:mb-4
          prose-p:font-serif prose-p:leading-relaxed prose-p:text-black prose-p:mb-8
          prose-a:text-blue-600 hover:prose-a:text-blue-800 prose-a:underline-offset-4
          prose-li:font-serif prose-li:text-black prose-strong:text-black
          prose-table:border-collapse prose-table:w-full prose-table:text-base
          prose-th:border-b-2 prose-th:border-gray-300 prose-th:p-4 prose-th:text-left prose-th:text-black
          prose-td:border-b prose-td:border-gray-200 prose-td:p-4 prose-td:text-black">
          <Markdown>{fullContent}</Markdown>
        </div>
      </div>
    </div>
  );
}
