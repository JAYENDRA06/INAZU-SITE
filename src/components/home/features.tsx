import Image from "next/image";
import Link from "next/link";
import { Bike, Car, Check, ImagePlus } from "lucide-react";
import { plannedFeatures } from "@/lib/features";
import { APP_SCREENS } from "@/lib/home-videos";

export function HomeFeatures() {
  return (
    <section id="features" className="sec--tight" aria-labelledby="features-title">
      <div className="container">
        <div className="feat__head">
          <h2 id="features-title">And the rest of the garage</h2>
          {plannedFeatures.map((feature) => (
            <p key={feature.key} className="feat__next" id="roadmap">
              <strong>Coming next: {feature.title}.</strong> {feature.description}
            </p>
          ))}
        </div>
        <div className="bento">
          <article className="tile tile--tall tile--stats">
            <div className="tile__art">
              <div className="tile__shot">
                <Image
                  src={APP_SCREENS.stats}
                  alt="INAZU stats: longest ride 357.1 km, fastest 116.7 km/h, total distance 550.6 km, 30 rides"
                  width={384}
                  height={832}
                  sizes="320px"
                />
              </div>
            </div>
            <h3>Stats and bests</h3>
            <p>Weekly charts and your all-time records.</p>
          </article>

          <article className="tile tile--garage">
            <div className="tile__art">
              <ul className="garage" aria-label="Example garage">
                <li className="garage__row is-on"><Bike aria-hidden /> CB 350 <Check aria-hidden className="garage__tick" /></li>
                <li className="garage__row garage__row--add"><Car aria-hidden /> Add a car</li>
              </ul>
            </div>
            <h3>Garage</h3>
            <p>Pick the bike or car from <Link href="/vehicle-garage">your garage</Link> before you ride.</p>
          </article>

          <article className="tile tile--memories">
            <div className="tile__art">
              <div className="slots" aria-hidden>
                <span className="slot slot--left" />
                <span className="slot slot--right" />
                <span className="slot is-on"><ImagePlus /></span>
              </div>
            </div>
            <h3>Memories</h3>
            <p>Three <Link href="/ride-memories">photos a ride</Link>. Group rides share an album.</p>
          </article>

          <article className="tile tile--tall tile--share">
            <div className="tile__art">
              <div className="tile__card">
                <Image
                  src={APP_SCREENS.shareCard}
                  alt="An INAZU share card for Night ride: route map, 9.13 km, 23m 40s, 23.2 km/h average, 89.9 km/h max"
                  width={554}
                  height={988}
                  sizes="320px"
                />
              </div>
            </div>
            <h3>Share the ride</h3>
            <p>A <Link href="/share-rides">ride card</Link> or sticker for Stories and WhatsApp.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
