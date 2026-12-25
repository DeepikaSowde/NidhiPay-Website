import "./Walkthrough.css";
import walkthroughVideo from "../assets/video/nidhipay-walkthrough.mp4";

export default function Walkthrough() {
  return (
    <section className="walkthrough-section" id="walkthrough">
      <div className="walkthrough-heading">
        <span className="section-eyebrow">WALKTHROUGH</span>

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
    </section>
  );
}