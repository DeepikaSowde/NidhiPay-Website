import "./Walkthrough.css";
import walkthroughVideo from "../assets/video/nidhipay-walkthrough.mp4";

export default function Walkthrough() {
  return (
    <section className="walkthrough-section" id="walkthrough">
      {/* Top curved/wavy separator */}
      <div className="walkthrough-wave walkthrough-wave-top" aria-hidden="true">
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none">
          <path
            d="M0,0 L1440,0 L1440,26 C1180,68 860,10 540,42 C280,68 120,38 0,24 Z"
            fill="#ffffff"
          />
          <path
            d="M0,24 C120,38 280,68 540,42 C860,10 1180,68 1440,26 L1440,38 C1180,76 860,22 540,52 C280,76 120,48 0,34 Z"
            fill="#D9EEE5"
            fillOpacity="0.55"
          />
        </svg>
      </div>

      <div className="walkthrough-heading">
        <div className="flex items-center justify-center gap-4">
          <span
            aria-hidden="true"
            className="h-px w-8 bg-[#D9EEE5] sm:w-14"
          />
          <span className="inline-flex rounded-full bg-[#EAF8F2] px-5 py-1.5 text-xs font-semibold tracking-[2px] text-[#075B43]">
            WALKTHROUGH
          </span>
          <span
            aria-hidden="true"
            className="h-px w-8 bg-[#D9EEE5] sm:w-14"
          />
        </div>

        <h2>
          Explore the complete system in just a{" "}
          <span className="text-[#C65A19]">few minutes</span>
        </h2>

        <p>
          A full walkthrough of NidhiPay, from the first login to
          settings and user management.
        </p>
      </div>

      <div className="walkthrough-video-wrapper">
        <video
          className="walkthrough-video"
          controls
          preload="metadata"
          playsInline
          poster=""
        >
          <source src={walkthroughVideo} type="video/mp4" />
          Your browser does not support the video element.
        </video>
      </div>

      {/* Bottom curved/wavy separator */}
      <div className="walkthrough-wave walkthrough-wave-bottom" aria-hidden="true">
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none">
          <path
            d="M0,34 C260,6 560,62 900,30 C1160,6 1320,36 1440,48 L1440,36 C1320,24 1160,-4 900,20 C560,52 260,-4 0,24 Z"
            fill="#D9EEE5"
            fillOpacity="0.55"
          />
          <path
            d="M0,72 L1440,72 L1440,48 C1320,36 1160,6 900,30 C560,62 260,6 0,34 Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </section>
  );
}