import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
    CallToolRequestSchema,
    ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
import fs from "fs/promises";
import path from "path";

const server = new Server(
    {
        name: "premium-blog-server",
        version: "0.1.0",
    },
    {
        capabilities: {
            tools: {},
        },
    }
);

const BLOG_ROOT = "c:\\Users\\nassh\\.gemini\\antigravity\\scratch\\02_Source_Code\\premium-blog";

server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            {
                name: "create_blog_post",
                description: "Create a new blog post in the premium blog project",
                inputSchema: {
                    type: "object",
                    properties: {
                        category: {
                            type: "string",
                            description: "The category of the blog post (e.g., finance, cooking, education)",
                        },
                        slug: {
                            type: "string",
                            description: "The URL slug for the post (e.g., my-new-post)",
                        },
                        title: {
                            type: "string",
                            description: "The title of the blog post",
                        },
                        content: {
                            type: "string",
                            description: "The main content (JSX/TSX form) of the blog post",
                        },
                    },
                    required: ["category", "slug", "title", "content"],
                },
            },
        ],
    };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
    if (request.params.name === "create_blog_post") {
        const { category, slug, title, content } = z.object({
            category: z.string(),
            slug: z.string(),
            title: z.string(),
            content: z.string(),
        }).parse(request.params.arguments);

        const targetDir = path.join(BLOG_ROOT, "src", "app", category, slug);
        const targetFile = path.join(targetDir, "page.tsx");

        try {
            await fs.mkdir(targetDir, { recursive: true });

            const fileContent = `import Link from "next/link";

export default function BlogPost() {
    return (
        <div className="min-h-screen bg-white font-sans pb-32">
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-5 py-4 flex justify-between items-center">
                <Link href="/" className="text-toss-dark font-bold text-lg">← HORANGI</Link>
            </nav>
            <article className="max-w-2xl mx-auto px-6 pt-8">
                <h1 className="text-3xl font-bold text-toss-dark leading-snug mb-8">${title}</h1>
                <div className="prose prose-blue max-w-none">
                    ${content}
                </div>
            </article>
        </div>
    );
}`;

            await fs.writeFile(targetFile, fileContent, "utf-8");
            return {
                content: [{ type: "text", text: `Successfully created blog post at ${targetFile}` }],
            };
        } catch (error) {
            return {
                isError: true,
                content: [{ type: "text", text: `Error: ${error.message}` }],
            };
        }
    }

    throw new Error("Tool not found");
});

async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
}

main().catch(console.error);
