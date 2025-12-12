import { getContentData } from "@/lib/content"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

export default async function InventoryPage() {
    const { content } = await getContentData("inventory")

    return (
        <div className="max-w-4xl mx-auto">
            <div className="markdown-content prose prose-slate dark:prose-invert max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
            </div>
        </div>
    )
}
