"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { toast } from "sonner";

interface ProgressContextType {
    completedItems: string[];
    markAsCompleted: (id: string) => void;
    isCompleted: (id: string) => boolean;
    progressPercentage: number;
    userLevel: string;
    totalItems: number;
    completedCount: number;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

// Total items considered for progress (Modules 1-3 projects + Intro videos/tasks)
// Currently we have 2 intro tasks + 12 projects = 14 items
const TOTAL_ITEMS = 14;

export function ProgressProvider({ children }: { children: React.ReactNode }) {
    const [completedItems, setCompletedItems] = useState<string[]>([]);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        const saved = localStorage.getItem("arduino-progress");
        if (saved) {
            try {
                setCompletedItems(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse progress", e);
            }
        }
    }, []);

    const saveProgress = (items: string[]) => {
        localStorage.setItem("arduino-progress", JSON.stringify(items));
        setCompletedItems(items);
    };

    const markAsCompleted = (id: string) => {
        if (!completedItems.includes(id)) {
            const newItems = [...completedItems, id];
            saveProgress(newItems);
            toast.success("Parabéns! Atividade concluída! 🎉");
        }
    };

    const isCompleted = (id: string) => completedItems.includes(id);

    const completedCount = completedItems.length;
    const progressPercentage = Math.round((completedCount / TOTAL_ITEMS) * 100);

    let userLevel = "Aspirante";
    if (completedCount >= 1) userLevel = "Iniciante";
    if (completedCount >= 4) userLevel = "Maker Curioso";
    if (completedCount >= 8) userLevel = "Inventor";
    if (completedCount >= 12) userLevel = "Engenheiro Júnior";
    if (completedCount >= 14) userLevel = "Mestre Jedi";

    if (!isClient) {
        return null; // or a loading spinner
    }

    return (
        <ProgressContext.Provider
            value={{
                completedItems,
                markAsCompleted,
                isCompleted,
                progressPercentage,
                userLevel,
                totalItems: TOTAL_ITEMS,
                completedCount,
            }}
        >
            {children}
        </ProgressContext.Provider>
    );
}

export function useProgress() {
    const context = useContext(ProgressContext);
    if (context === undefined) {
        throw new Error("useProgress must be used within a ProgressProvider");
    }
    return context;
}
