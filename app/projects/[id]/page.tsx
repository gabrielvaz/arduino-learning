import { getContentData, getAllProjectIds } from "@/lib/content"
import { PROJECT_STEPS } from "@/lib/project-steps"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { Separator } from "@/components/ui/separator"
import { CodeEditor } from "@/components/code-editor"

import { ProjectHeader } from "@/components/project-header";

interface Props {
    params: {
        id: string
    }
}

export async function generateStaticParams() {
    const paths = getAllProjectIds()
    return paths.map((path) => path.params)
}

export default async function ProjectPage({ params }: Props) {
    const { id } = await params
    const { content, metadata } = await getContentData(`project-${id}`)

    // Simple extraction of the first C++ code block for the editor
    const codeMatch = content.match(/```cpp\n([\s\S]*?)\n```/);
    const initialCode = codeMatch ? codeMatch[1] : "// Nenhum código encontrado automaticamente.";

    return (
        <div className="max-w-4xl mx-auto pb-20">
            <ProjectHeader
                id={id}
                title={metadata.title || `Projeto ${id}`}
                subtitle="Laboratório Maker"
                steps={PROJECT_STEPS[id] || []}
            />

            {/* Video & Media Section */}
            {(metadata.videoUrl || metadata.referenceUrl) && (
                <div className="grid md:grid-cols-2 gap-6 mt-6 mb-8">
                    {metadata.videoUrl && (
                        <div className="aspect-video w-full rounded-xl overflow-hidden shadow-lg border bg-muted">
                            <iframe
                                width="100%"
                                height="100%"
                                src={`https://www.youtube.com/embed/${metadata.videoUrl}`}
                                title="YouTube video player"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                    )}
                    <div className="flex flex-col justify-center space-y-4">
                        <div className="p-4 border rounded-lg bg-card/50">
                            <h3 className="font-semibold mb-2 flex items-center gap-2">
                                Aprenda Mais
                            </h3>
                            <p className="text-sm text-muted-foreground mb-4">
                                Assista ao vídeo ao lado para ver como funciona e confira o tutorial de referência abaixo.
                            </p>
                            {metadata.referenceUrl && (
                                <a
                                    href={metadata.referenceUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-primary hover:underline inline-flex items-center gap-1"
                                >
                                    Ver Tutorial de Referência
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Markdown Content (Guide) */}
            <div className="markdown-content prose prose-slate dark:prose-invert max-w-none prose-headings:font-bold prose-h1:text-3xl prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4 prose-p:leading-relaxed prose-li:my-1 mb-12">
                <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                        h2: ({ node, ...props }) => <h2 className="border-b pb-2 text-primary" {...props} />,
                        img: ({ node, ...props }) => <img className="rounded-lg shadow-md border mx-auto my-6" {...props} />,
                        // Hide the cpp code blocks from normal markdown flow since we showed it in editor
                        code: ({ node, inline, className, children, ...props }: any) => {
                            const match = /language-(\w+)/.exec(className || '')
                            const isCpp = match && (match[1] === 'cpp' || match[1] === 'c');

                            if (!inline && isCpp) {
                                return <div className="text-xs text-muted-foreground italic my-4 border p-2 rounded bg-muted/50 text-center">Código movido para a área "Hackeável" abaixo.</div>
                            }

                            return (
                                <code className={className} {...props}>
                                    {children}
                                </code>
                            )
                        }
                    }}
                >
                    {content}
                </ReactMarkdown>
            </div>

            <Separator className="my-8" />

            {/* Interactive Editor Section (Moved to Bottom) */}
            <div className="mt-8 mb-8 p-6 border rounded-xl bg-card shadow-sm">
                <div className="mb-6">
                    <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                        👩‍💻 Área de Código (Hackeável)
                    </h3>
                    <p className="text-muted-foreground">
                        Aqui está a mágica! Você pode alterar os números, mudar a velocidade e depois clicar em salvar/copiar para enviar para o Arduino.
                    </p>
                </div>
                <CodeEditor initialCode={initialCode} filename={`projeto_${id}`} />
            </div>
        </div>
    )
}
