import Link from "next/link";

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-6">
            <div className="text-center max-w-2xl">
                <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-8 font-medium">
                    404 — Page Not Found
                </p>
                <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight leading-[0.9] text-foreground mb-8">
                    OOPS!
                </h1>
                <p className="text-lg text-muted-foreground font-light mb-12">
                    The page you're looking for doesn't exist or has been moved.
                </p>
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 px-8 py-3 rounded-full border border-foreground/20 text-sm tracking-[0.15em] uppercase text-foreground/70 hover:text-foreground hover:border-foreground/50 transition-all duration-500 font-medium"
                >
                    Back to Home
                </Link>
            </div>
        </div>
    );
}
