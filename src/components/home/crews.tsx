export function HomeCrews() {
  return (
    <section id="crews" className="scroll-mt-20 border-t border-(--border-soft) py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-(--accent)">Crews</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-(--text-strong) sm:text-4xl">
              Your circle. Your nights. Your board.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-(--text-muted) sm:text-base">
              Build a crew, invite your people, and post group rides in Standard, Sprint, or Circuit.
              Everyone RSVPs, rides together, then shares photos and a leaderboard for that night —
              not some random global list.
            </p>
          </div>

          <ol className="space-y-4">
            {[
              {
                step: "01",
                title: "Invite your people",
                body: "Send an invite link. Friends tap it and open straight into your crew in the app.",
              },
              {
                step: "02",
                title: "Plan the night",
                body: "Pick a mode, set when and where you meet, add a finish or gate if the ride needs one.",
              },
              {
                step: "03",
                title: "Ride, then keep the night",
                body: "Everyone’s sessions land on the same ride. Climb the board and save the photos together.",
              },
            ].map((item) => (
              <li
                key={item.step}
                className="grid grid-cols-[auto_1fr] gap-4 rounded-2xl border border-(--border-soft) bg-(--surface) px-5 py-4"
              >
                <span className="font-mono text-xs text-(--accent)">{item.step}</span>
                <div>
                  <h3 className="font-display text-lg font-bold text-(--text-strong)">{item.title}</h3>
                  <p className="mt-1 text-sm text-(--text-muted)">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
