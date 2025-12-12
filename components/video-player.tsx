export function VideoPlayer({ url, title }: { url: string; title: string }) {
    return (
        <div className="aspect-video w-full overflow-hidden rounded-lg border bg-slate-950 shadow-sm relative">
            <iframe
                src={url}
                title={title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
            />
        </div>
    );
}
