import { Injectable } from "@angular/core";

export interface ViewerImage {
    src: string;
    author: string;
    index: number;
}

export type InlinePart =
    | { type: 'text'; value: string }
    | { type: 'bold'; value: string }
    | { type: 'italic'; value: string }
    | { type: 'link'; value: string; url: string }
    | { type: 'break' };

export type ArticleBlock =
    | { type: 'paragraph'; content: InlinePart[] }
    | { type: 'heading'; content: InlinePart[] }
    | { type: 'list'; items: InlinePart[][] }
    | { type: 'imageGallery'; images: ViewerImage[] }
    | { type: 'video'; videoId: string };

export interface ParsedMarkdown {
    blocks: ArticleBlock[];
    images: ViewerImage[];
}


@Injectable({
    providedIn: 'root'
})
export class MarkdownParser {

    parse(markdown: string): ParsedMarkdown {
        const blocks: ArticleBlock[] = [];
        const images: ViewerImage[] = [];

        let paragraph: InlinePart[] = [];
        let listItems: InlinePart[][] = [];
        let imageGroup: ViewerImage[] = [];

        const parseInline = (text: string): InlinePart[] => {
            const parts: InlinePart[] = [];

            const lineBreak = text.endsWith('\\');
            if (lineBreak) text = text.slice(0, -1);

            const regex = /\*\*(.+?)\*\*|\*([^*]+?)\*|\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;

            let lastIndex = 0;
            let match: RegExpExecArray | null;

            while ((match = regex.exec(text)) !== null) {
                if (match.index > lastIndex) {
                    parts.push({
                    type: 'text',
                    value: text.slice(lastIndex, match.index)
                    });
                }

                if (match[1] !== undefined) {
                    parts.push({
                    type: 'bold',
                    value: match[1]
                    });
                } else if (match[2] !== undefined) {
                    parts.push({
                    type: 'italic',
                    value: match[2]
                    });
                } else if (match[3] !== undefined && match[4] !== undefined) {
                    parts.push({
                    type: 'link',
                    value: match[3],
                    url: match[4]
                    });
                }

                lastIndex = regex.lastIndex;
            }

            if (lastIndex < text.length) {
                parts.push({
                    type: 'text',
                    value: text.slice(lastIndex)
                });
            }

            if (lineBreak) {
                parts.push({ type: 'break' });
            }

            return parts;
        };

        const closeParagraph = () => {
            if (paragraph.length) {
                blocks.push({
                    type: 'paragraph',
                    content: paragraph
                });

                paragraph = [];
            }
        };

        const closeList = () => {
            if (listItems.length) {
                blocks.push({
                    type: 'list',
                    items: listItems
                });

                listItems = [];
            }
        };

        const closeImageGroup = () => {
            if (imageGroup.length) {
                blocks.push({
                    type: 'imageGallery',
                    images: imageGroup
                });

                imageGroup = [];
            }
        };

        const closeAll = () => {
            closeParagraph();
            closeList();
            closeImageGroup();
        };

        const lines = markdown.trim().split(/\r?\n/);

        for (const rawLine of lines) {
            const line = rawLine.trim();

            if (!line) {
                closeAll();
                continue;
            }

            // --- VIDEO ---
            const videoMatch = line.match(/^@\[[^\]]*\]\(https?:\/\/youtu\.be\/([a-zA-Z0-9_-]{11})\)$/);
            if (videoMatch) {
                closeAll();

                blocks.push({
                    type: 'video',
                    videoId: videoMatch[1]
                })

                continue;
            }

            // --- IMAGES ---
            const imageMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);

            if (imageMatch) {
                closeParagraph();
                closeList();

                const image: ViewerImage = {
                    src: imageMatch[2],
                    author: imageMatch[1],
                    index: images.length
                };

                images.push(image);
                imageGroup.push(image);

                continue;
            }
            closeImageGroup();

            // --- TITLE ---
            if (line.startsWith('## ')) {
                closeAll();

                blocks.push({
                    type: 'heading',
                    content: parseInline(line.substring(3))
                });

                continue;
            }

            // --- LIST ---
            if (line.startsWith('- ')) {
                closeParagraph();

                listItems.push(parseInline(line.substring(2)));
                continue;
            }

            // --- PARAGRAPH
            closeList();

            const inlineParts = parseInline(line);

            if (paragraph.length) {
                paragraph.push({ type: 'text', value: ' ' }, ...inlineParts);
            } else {
                paragraph = inlineParts;
            }
        }

        closeAll();

        return {blocks, images};
        }


    // parse(markdown: string): [string, ViewerImage[]] {
    //     let listOpened = false;
    //     let paragraphOpened = false;
    //     let imageOpened = false;
    //     let imageIndex = 0;

    //     const images: ViewerImage[] = [];

    //     const closeList = () => {
    //         if (listOpened) {
    //             listOpened = false;
    //             return '</ul>';
    //         }

    //         return '';
    //     };

    //     const closeParagraph = () => {
    //         if (paragraphOpened) {
    //             paragraphOpened = false;
    //             return '</p>';
    //         }

    //         return '';
    //     };

    //     const closeImageGroup = () => {
    //         if (imageOpened) {
    //             imageOpened = false;
    //             return '</div>';
    //         }

    //         return '';
    //     };

    //     const escapeHtml = (text: string): string => {
    //         return text.replace(/[&"']/g, (char) => ({
    //             '&': '&amp;',
    //             '"': '&quot;',
    //             "'": '&#39;'
    //         })[char]!);
    //     };

    //     const changeFormatting = (line: string, symbol: string, htmlSymbol: string): string => {
    //         const escapedSymbol = symbol.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    //         return line.replace(
    //             new RegExp(`${escapedSymbol}(.+?)${escapedSymbol}`, 'g'),
    //             `<${htmlSymbol}>$1</${htmlSymbol}>`
    //         );
    //     };

    //     const parseLinks = (line: string): string => {
    //         return line.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (match, text, url) => 
    //             `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${text}</a>`
    //         );
    //     };

    //     const lines = markdown.trim().split(/\r?\n/).map((line) => {
    //         line = line.trim();

    //         if (!line) {
    //             if (paragraphOpened) {
    //                 return '<br><br>';
    //             }

    //             return closeList() + '<br>';
    //         } 

    //         const imageMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    //         if (imageMatch) {
    //             const alt = escapeHtml(imageMatch[1]);
    //             const src = escapeHtml(imageMatch[2]);

    //             images.push({
    //                 src: src,
    //                 author: ""
    //             });

    //             imageIndex++;
    //             if (imageOpened) {
    //                 return `
    //                     <div class="image" id="image-${imageIndex}">
    //                         <img src="assets/images/${src}" alt="${alt}"
    //                     </div>`
    //             }

    //             imageOpened = true;
    //             return closeList() + closeParagraph() + `
    //                 <div class="image-gallery">
    //                     <div class="image" id="image-${imageIndex}">
    //                         <img src="assets/images/${src}" alt="${alt}">
    //                     </div>`
    //         };

    //         closeImageGroup();

    //         let parsedLine = escapeHtml(line);

    //         parsedLine = changeFormatting(parsedLine, "**", "strong");
    //         parsedLine = changeFormatting(parsedLine, "*", "em");
    //         parsedLine = parseLinks(parsedLine);

    //         if (parsedLine.endsWith("\\")) {
    //             parsedLine = parsedLine.slice(0, -1) + "<br>"
    //         }

    //         if (line.startsWith("## ")) {
    //             return closeList() + closeParagraph() + `<h3>${parsedLine.substring(3)}</h3>`;
    //         } else if (line.startsWith("- ")) {
    //             const content = parsedLine.substring(2);
    //             if (!listOpened) {
    //                 listOpened = true;
    //                 return closeParagraph() + `<ul><li>${content}</li>`;
    //             }

    //             return `<li>${content}</li>`;
    //         }

    //         if (!paragraphOpened) {
    //             paragraphOpened = true;
    //             return closeList() + `<p>${parsedLine}`;
                
    //         }

    //         return parsedLine;
    //     });

    //     console.log(lines)

    //     return [lines.join(""), images];
    // }
}