"use client";

import Link from "next/link"
import { ComponentProps } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, CircuitBoard, Box, BookOpen, Trophy, PlayCircle } from "lucide-react"
import { useProgress } from "@/hooks/use-progress"
import { Progress } from "@/components/ui/progress"
import { COURSE_MODULES } from "@/lib/course-data"

interface SidebarProps extends ComponentProps<"div"> {
    playlists: string[]
}

export function Sidebar({ className }: SidebarProps) {
    const { userLevel, progressPercentage, completedCount, totalItems } = useProgress();

    return (
        <div className={cn("pb-12 flex flex-col h-full", className)}>
            <div className="space-y-4 py-4 flex-1 overflow-y-auto">
                <div className="px-3 py-2">
                    <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
                        Arduino Lab
                    </h2>
                    <div className="space-y-1">
                        <Link href="/">
                            <Button variant="secondary" className="w-full justify-start">
                                <CircuitBoard className="mr-2 h-4 w-4" />
                                Dashboard
                            </Button>
                        </Link>
                        <Link href="/inventory">
                            <Button variant="ghost" className="w-full justify-start">
                                <Box className="mr-2 h-4 w-4" />
                                Inventário
                            </Button>
                        </Link>
                        <Link href="/setup-mac">
                            <Button variant="ghost" className="w-full justify-start">
                                <CircuitBoard className="mr-2 h-4 w-4" />
                                Setup Mac
                            </Button>
                        </Link>
                    </div>
                </div>

                {COURSE_MODULES.map((module) => (
                    <div key={module.id} className="px-3 py-2">
                        <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight flex items-center gap-2">
                            <module.icon className="w-4 h-4 text-muted-foreground" />
                            {module.title}
                        </h2>
                        <div className="space-y-1">
                            {module.items.map((item) => {
                                const isProject = item.type === 'project';
                                const href = isProject ? `/projects/${item.projectId}` : `/#${item.id}`; // Video anchors if not a project page? Or just link to projects.
                                // Logic: If it's a video item on Dashboard, we might not have a dedicated page. 
                                // Ideally, everything should be navigable.
                                // For now, let's only link actual projects in the sidebar or video items if acceptable.
                                // Actually, user wants "all modules and lessons".

                                return (
                                    <Link key={item.id} href={isProject ? `/projects/${item.projectId}` : "/"}>
                                        <Button
                                            variant="ghost"
                                            className={cn(
                                                "w-full justify-start text-xs h-9 truncate",
                                                !isProject && "opacity-70"
                                            )}
                                        >
                                            {isProject ? <BookOpen className="mr-2 h-3 w-3" /> : <PlayCircle className="mr-2 h-3 w-3" />}
                                            {item.title}
                                        </Button>
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {/* Gamification Area */}
            <div className="px-6 py-4 border-t bg-slate-50/50">
                <div className="flex items-center gap-2 mb-2">
                    <Trophy className="h-5 w-5 text-yellow-500" />
                    <span className="font-bold text-sm text-slate-700">Sua Evolução</span>
                </div>
                <div className="space-y-3">
                    <div className="flex justify-between items-center text-xs">
                        <span className="font-semibold text-primary">{userLevel}</span>
                        <span className="text-muted-foreground">{completedCount}/{totalItems}</span>
                    </div>
                    <Progress value={progressPercentage} className="h-2" />
                    <p className="text-[10px] text-muted-foreground text-center">
                        Continue aprendendo para subir de nível!
                    </p>
                </div>
            </div>
        </div>
    )
}

export function MobileSidebar() {
    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 lg:hidden">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Toggle Menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="pr-0">
                <Sidebar playlists={[]} />
            </SheetContent>
        </Sheet>
    )
}
