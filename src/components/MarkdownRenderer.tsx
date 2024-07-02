import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownRenderProps {
    /**
     * Contenido en formato Markdown que se renderizará.
     */
	markdownContent: string;
}

/**
 * Componente para renderizar contenido Markdown utilizando ReactMarkdown.
 * 
 * @param {MarkdownRenderProps} props Propiedades del componente MarkdownRender.
 * @param {string} props.markdownContent Contenido en formato Markdown a renderizar.
 * @returns {JSX.Element} Componente para renderizar contenido Markdown.
 */
const MarkdownRender: React.FC<MarkdownRenderProps> = ({ markdownContent }: MarkdownRenderProps): JSX.Element => {
	return (
		<div className="markdown-body">
			{/* Utilizando ReactMarkdown para renderizar el contenido Markdown */}
			<ReactMarkdown children={markdownContent} remarkPlugins={[remarkGfm]} />
		</div>
	);
};

export default MarkdownRender;
