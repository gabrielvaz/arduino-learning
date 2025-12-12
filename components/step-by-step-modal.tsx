"use client";

import { Dialog, DialogContent, DialogTitle, DialogTrigger, DialogHeader, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react"
import Image from "next/image"
import { Step } from "@/lib/project-steps"

interface StepByStepModalProps {
    steps: Step[]
    title: string
}

export function StepByStepModal({ steps, title }: StepByStepModalProps) {
    const [currentStep, setCurrentStep] = useState(0)
    const [open, setOpen] = useState(false)

    if (!steps || steps.length === 0) return null;

    const step = steps[currentStep]

    const nextStep = () => {
        if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1)
    }

    const prevStep = () => {
        if (currentStep > 0) setCurrentStep(currentStep - 1)
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" className="gap-2 border-primary text-primary hover:bg-primary/10">
                    <BookOpen className="w-4 h-4" />
                    Guia Visual Passo a Passo
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-[95vw] h-[90vh] flex flex-col p-0 gap-0 overflow-hidden sm:max-w-screen-xl sm:h-[85vh] sm:rounded-xl">
                {/* Header */}
                <div className="p-4 border-b flex justify-between items-center bg-card z-10">
                    <div className="flex flex-col">
                        <DialogTitle>{title}</DialogTitle>
                        <DialogDescription>Passo {currentStep + 1} de {steps.length}</DialogDescription>
                    </div>
                </div>

                <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
                    {/* Visual Area */}
                    <div className="flex-1 bg-muted/20 flex items-center justify-center p-6 relative">
                        {step.image ? (
                            <div className="relative w-full h-full">
                                <Image
                                    src={step.image}
                                    alt={step.title}
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </div>
                        ) : (
                            <div className="text-muted-foreground flex flex-col items-center opacity-50">
                                <BookOpen className="w-16 h-16 mb-4" />
                                <span className="text-lg">Sem imagem disponível</span>
                            </div>
                        )}
                    </div>

                    {/* Text Area */}
                    <div className="md:w-[400px] p-6 bg-card border-l flex flex-col justify-between overflow-y-auto">
                        <div className="space-y-6">
                            <h3 className="text-2xl font-bold text-primary">{step.title}</h3>
                            <div className="text-lg text-muted-foreground leading-relaxed prose dark:prose-invert">
                                <p>{step.description}</p>
                            </div>
                        </div>

                        <div className="flex gap-4 mt-8 pt-6 border-t">
                            <Button
                                variant="outline"
                                onClick={prevStep}
                                disabled={currentStep === 0}
                                className="flex-1"
                            >
                                <ChevronLeft className="w-4 h-4 mr-2" />
                                Anterior
                            </Button>
                            <Button
                                onClick={nextStep}
                                disabled={currentStep === steps.length - 1}
                                className="flex-1"
                            >
                                Próximo
                                <ChevronRight className="w-4 h-4 ml-2" />
                            </Button>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
