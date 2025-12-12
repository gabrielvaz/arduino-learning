import { Sidebar, MobileSidebar } from "@/components/sidebar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Toaster } from "@/components/ui/sonner"

export default function AppLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen flex-col">
            <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-6 lg:h-[60px] lg:px-6">
                <MobileSidebar />
                <div className="w-full flex-1">
                    <h1 className="text-lg font-semibold">Arduino Maker Lab</h1>
                </div>
            </header>
            <div className="flex-1 items-start md:grid md:grid-cols-[220px_1fr] lg:grid-cols-[240px_1fr]">
                <aside className="fixed top-14 z-30 -ml-2 hidden h-[calc(100vh-3.5rem)] w-full shrink-0 overflow-y-auto border-r md:sticky md:block">
                    <Sidebar playlists={[]} />
                </aside>
                <main className="flex w-full flex-col overflow-hidden p-4 md:p-6 lg:p-8">
                    {children}
                </main>
            </div>
            <Toaster />
        </div>
    )
}
