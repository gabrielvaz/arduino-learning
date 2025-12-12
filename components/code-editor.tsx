'use client';

import React, { useState } from 'react';
import Editor from 'react-simple-code-editor';
import { highlight, languages } from 'prismjs';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-c';
import 'prismjs/components/prism-cpp';
import 'prismjs/components/prism-arduino';
import { Button } from '@/components/ui/button';
import { Check, Copy, Download, Save, Terminal } from 'lucide-react';
import { toast } from 'sonner';

interface CodeEditorProps {
    initialCode: string;
    filename: string;
}

export function CodeEditor({ initialCode, filename }: CodeEditorProps) {
    const [code, setCode] = useState(initialCode);
    const [isSaving, setIsSaving] = useState(false);
    const [copied, setCopied] = useState(false);

    const copyToClipboard = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const saveToDisk = async () => {
        setIsSaving(true);
        try {
            const response = await fetch('/api/save-sketch', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ code, filename }),
            });

            if (response.ok) {
                alert('Código salvo com sucesso na pasta arduino-sketches!');
            } else {
                alert('Erro ao salvar.');
            }
        } catch (error) {
            console.error(error);
            alert('Erro de conexão.');
        } finally {
            setIsSaving(false);
        }
    };

    const downloadFile = () => {
        const element = document.createElement("a");
        const file = new Blob([code], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = `${filename}.ino`;
        document.body.appendChild(element);
        element.click();
    };

    return (
        <div className="rounded-lg border bg-zinc-950 text-white overflow-hidden shadow-sm my-6">
            <div className="flex items-center justify-between px-4 py-2 bg-zinc-900 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-green-400" />
                    <span className="text-xs font-mono text-zinc-400">{filename}.ino</span>
                </div>
                <div className="flex gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-zinc-800" onClick={copyToClipboard} title="Copiar">
                        {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-zinc-800" onClick={downloadFile} title="Download .ino">
                        <Download className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-zinc-800" onClick={saveToDisk} disabled={isSaving} title="Salvar no computador">
                        <Save className="h-4 w-4" />
                    </Button>
                </div>
            </div>
            <div className="p-4 font-mono text-sm overflow-auto max-h-[500px]">
                <Editor
                    value={code}
                    onValueChange={code => setCode(code)}
                    highlight={code => highlight(code, languages.cpp, 'cpp')}
                    padding={10}
                    style={{
                        fontFamily: '"Fira code", "Fira Mono", monospace',
                        fontSize: 14,
                    }}
                    className="min-h-[200px]"
                />
            </div>
        </div>
    );
}
