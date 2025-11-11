export default function EventsPage() {
    return (
        <div className="mx-auto max-w-6xl px-3 py-3 sm:px-4 lg:px-6">
            <div className="rounded-2xl border-2 border-secondary/70 bg-gradient-to-br from-card via-secondary/8 via-accent/5 to-primary/5 p-6 sm:p-8 lg:p-10">
                <div className="text-center mb-8">
                    <h1 className="font-cinzel text-4xl font-bold mb-6 bg-gradient-to-r from-primary via-accent via-secondary to-primary bg-clip-text text-transparent sm:text-5xl lg:text-6xl">
                        Upcoming Events
                    </h1>
                </div>
                <p className="text-lg text-foreground leading-relaxed">
                    Check back soon for upcoming events and activities.
                </p>
            </div>
        </div>
    );
}

