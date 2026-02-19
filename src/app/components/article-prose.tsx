import ReactMarkdown from 'react-markdown';
import { DefinitionPopover } from './definition-popover';
import type { Components } from 'react-markdown';

interface ArticleProseProps {
  content: string;
  className?: string;
}

/**
 * Renders markdown content with definition popover support.
 *
 * To add a definition, use this pattern in markdown:
 *   [term](#define:Your definition text here)
 *
 * The term will render as an interactive element with a popover showing the definition.
 */
export function ArticleProse({ content, className = 'prose prose-lg max-w-none' }: ArticleProseProps) {
  const components: Components = {
    a: ({ href, children, ...props }) => {
      // Check for definition links: [term](#define:definition text)
      if (href && href.startsWith('#define:')) {
        const definition = decodeURIComponent(href.slice(8));
        return (
          <DefinitionPopover term={children} definition={definition} />
        );
      }

      // Regular link rendering
      return (
        <a href={href} {...props}>
          {children}
        </a>
      );
    },
  };

  return (
    <div className={className}>
      <ReactMarkdown components={components}>{content}</ReactMarkdown>
    </div>
  );
}
