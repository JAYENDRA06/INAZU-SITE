import Image from "next/image";
import { appStoreUrl, playStoreUrl } from "@/lib/site-config";
import { APP_SCREENS } from "@/lib/home-videos";

export function HomeDownload() {
  return (
    <section id="download" className="band" aria-labelledby="download-title">
      <div className="container band__grid">
        <div>
          <h2 id="download-title">Get INAZU. Ride tonight.</h2>
          <div className="hero__actions">
            <a href={appStoreUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Download on the App Store
            </a>
            <a href={playStoreUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              Get it on Google Play
            </a>
          </div>
          <dl>
            <div>
              <dt>iPhone</dt>
              <dd>iOS 15.1 or later</dd>
            </div>
            <div>
              <dt>Android</dt>
              <dd>Android 7.0 or later</dd>
            </div>
          </dl>
        </div>
        <div className="shot">
          <Image
            src={APP_SCREENS.stats}
            alt="Your stats in INAZU: highlights, this week and the past 12 weeks of distance"
            width={384}
            height={832}
            sizes="288px"
          />
        </div>
      </div>
    </section>
  );
}
