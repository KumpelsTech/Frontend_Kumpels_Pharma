import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownRenderProps {
	markdownContent: string;
}

const MarkdownRender: React.FC<MarkdownRenderProps> = ({ markdownContent }) => {
	return (
		<div className="markdown-body">
			<ReactMarkdown children={markdownContent} remarkPlugins={[remarkGfm]} />
		</div>
	);
};

export default MarkdownRender;
