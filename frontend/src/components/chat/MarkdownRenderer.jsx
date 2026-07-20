import React from "react";

import ReactMarkdown from "react-markdown";

import remarkGfm from "remark-gfm";

import CodeBlock from "./CodeBlock";

const MarkdownRenderer = ({ content }) => {

    return (

        <ReactMarkdown

            remarkPlugins={[remarkGfm]}

            components={{

                code({

                    inline,

                    className,

                    children,

                    ...props

                }) {

                    const match =
                        /language-(\w+)/.exec(className || "");

                    return !inline && match ? (

                        <CodeBlock

                            language={match[1]}

                            value={String(children).replace(/\n$/, "")}

                        />

                    ) : (

                        <code
                            className={className}
                            {...props}
                        >

                            {children}

                        </code>

                    );

                }

            }}

        >

            {content}

        </ReactMarkdown>

    );

};

export default MarkdownRenderer;