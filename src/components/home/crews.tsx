import Link from "next/link";
import { HomeLeaderboardPreview } from "./leaderboard-preview";

const steps = [
  {
    title: "Invite your people",
    body: "One link opens your crew in the app.",
  },
  {
    title: "Plan the night",
    body: "Pick a mode, a time and where you meet.",
  },
  {
    title: "Ride, then keep it",
    body: "Climb the ride’s board and share the photos.",
  },
];

export function HomeCrews() {
  return (
    <section id="crews" className="sec" aria-labelledby="crews-title">
      <div className="container crew">
        <div>
          <div className="head">
            <h2 id="crews-title">Your circle. Your nights. Your board.</h2>
            <p className="lead">
              <Link href="/crews">Group rides</Link> in any mode, each with its own board and album.
            </p>
          </div>
          <ol className="steps">
            {steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
        <HomeLeaderboardPreview />
      </div>
    </section>
  );
}
