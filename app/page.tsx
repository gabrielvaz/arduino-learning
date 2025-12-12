"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Circle, PlayCircle, BookOpen } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { COURSE_MODULES } from "@/lib/course-data"
import { useProgress } from "@/hooks/use-progress"
import { VideoPlayer } from "@/components/video-player"
import { cn } from "@/lib/utils"

export default function Home() {
  const { isCompleted } = useProgress();

  return (
    <div className="flex flex-col gap-8 pb-10">
      <div className="flex items-center justify-between border-b pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Meus Cursos</h1>
          <p className="text-muted-foreground mt-1">
            Continue de onde parou e suba de nível!
          </p>
        </div>
      </div>

      <div className="space-y-12">
        {COURSE_MODULES.map((module) => (
          <div key={module.id} className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-primary/10 rounded-lg text-primary">
                <module.icon className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight">{module.title}</h2>
                <p className="text-sm text-muted-foreground">{module.description}</p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
              {module.items.map((item) => {
                const completed = isCompleted(item.id);
                // Video Card Logic
                if (item.type === "video" && item.videoUrl) {
                  return (
                    <Card key={item.id} className="col-span-full border-none shadow-none bg-transparent">
                      <div className="flex items-center gap-2 mb-2">
                        <PlayCircle className="w-5 h-5 text-primary" />
                        <h3 className="font-semibold text-lg">{item.title}</h3>
                        {completed && <Badge variant="secondary" className="ml-auto bg-green-100 text-green-800"><CheckCircle2 className="w-3 h-3 mr-1" /> Visto</Badge>}
                      </div>
                      <div className="rounded-xl overflow-hidden border shadow-sm bg-card">
                        <VideoPlayer url={item.videoUrl} title={item.title} />
                      </div>
                    </Card>
                  )
                }

                // Project Card Logic
                return (
                  <Link href={item.projectId ? `/projects/${item.projectId}` : "#"} key={item.id} className="group block h-full">
                    <Card className={cn(
                      "h-full transition-all duration-200 hover:shadow-lg border-l-4",
                      completed
                        ? "border-l-green-500 bg-green-50/10 border-t-muted/20 border-r-muted/20 border-b-muted/20"
                        : "border-l-primary/0 hover:border-l-primary"
                    )}>
                      <CardHeader className="pb-3">
                        <div className="flex justify-between items-start mb-2">
                          <Badge variant="secondary" className="font-normal text-xs">
                            {item.duration}
                          </Badge>
                          {completed ? (
                            <div className="flex items-center text-green-600 text-xs font-medium bg-green-100 px-2 py-1 rounded-full">
                              <CheckCircle2 className="w-3 h-3 mr-1" /> Concluído
                            </div>
                          ) : (
                            <div className="flex items-center text-muted-foreground text-xs font-medium bg-muted px-2 py-1 rounded-full">
                              <Circle className="w-3 h-3 mr-1" /> Pendente
                            </div>
                          )}
                        </div>
                        <CardTitle className="group-hover:text-primary transition-colors text-xl">
                          {item.title}
                        </CardTitle>
                        <CardDescription className="line-clamp-2 mt-2">
                          {item.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className={cn(
                          "w-full py-2 rounded-md text-center text-sm font-medium transition-colors",
                          completed
                            ? "text-green-700 bg-green-100/50 group-hover:bg-green-100"
                            : "text-primary bg-primary/10 group-hover:bg-primary group-hover:text-primary-foreground"

                        )}>
                          {completed ? "Revisar Aula" : "Começar Agora"}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>
            <Separator className="mt-8" />
          </div>
        ))}
      </div>
    </div>
  );
}

