"use client";

import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle, ArrowLeft } from "lucide-react";
import { useProgress } from "@/hooks/use-progress";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

import { StepByStepModal } from "@/components/step-by-step-modal";
import { Step } from "@/lib/project-steps";

interface ProjectHeaderProps {
    id: string;
    title: string;
    subtitle?: string;
    steps?: Step[];
}

export function ProjectHeader({ id, title, subtitle, steps }: ProjectHeaderProps) {
    const { isCompleted, markAsCompleted } = useProgress();
    const completed = isCompleted(`proj-${id}`);

    return (
        <div className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div>
                    <Link href="/" className="text-xs text-muted-foreground hover:text-primary mb-2 flex items-center gap-1">
                        <ArrowLeft className="w-3 h-3" /> Voltar ao Dashboard
                    </Link>
                    <h1 className="text-2xl font-bold tracking-tight uppercase text-primary">
                        {title}
                    </h1>
                    {subtitle && <p className="text-muted-foreground">{subtitle}</p>}
                </div>

                <div className="flex gap-2 w-full md:w-auto">
                    {steps && steps.length > 0 && <StepByStepModal steps={steps} title={title} />}

                    <Button
                        onClick={() => markAsCompleted(`proj-${id}`)}
                        variant={completed ? "outline" : "default"}
                        className={cn(
                            "gap-2 transition-all flex-1 md:flex-none",
                            completed && "bg-green-50 text-green-700 border-green-200 hover:bg-green-100 hover:text-green-800"
                        )}
                        disabled={completed}
                    >
                        {completed ? (
                            <>
                                <CheckCircle2 className="w-4 h-4" /> Concluído
                            </>
                        ) : (
                            <>
                                <Circle className="w-4 h-4" /> Concluir Aula
                            </>
                        )}
                    </Button>
                </div>
            </div>
            <Separator />
        </div>
    );
}
