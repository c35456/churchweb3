export default function GivePage() {
    return (
        <div className="mx-auto max-w-6xl px-3 py-3 sm:px-4 lg:px-6">
            <div className="rounded-2xl border-2 border-accent/70 bg-gradient-to-br from-card via-accent/10 via-primary/5 to-secondary/5 p-6 sm:p-8 lg:p-10">
                <div className="text-center mb-8">
                    <h1 className="font-cinzel text-4xl font-bold mb-6 bg-gradient-to-r from-primary via-accent via-secondary to-primary bg-clip-text text-transparent sm:text-5xl lg:text-6xl">
                        Give
                    </h1>
                </div>
                <p className="text-lg text-foreground leading-relaxed mb-8">
                    Thank you for your generous heart. Your giving helps us serve our community and spread God&apos;s love.
                </p>
                <div className="rounded-xl border-2 border-primary/60 bg-gradient-to-br from-muted via-primary/20 to-secondary/15 p-6 backdrop-blur-sm shadow-xl ring-1 ring-primary/40">
                    <p className="text-foreground text-base">
                        Online giving platform coming soon. Please contact the church office for giving options.
                    </p>
                </div>
            </div>
        </div>
    );
}

