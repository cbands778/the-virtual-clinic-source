import { Activity, CalendarDays, HeartPulse, ShieldCheck, Video } from "lucide-react";
import navLogo from "@/assets/tvc-nav-logo.png";

export function HeroPhone() {
  return (
    <div className="hero-phone-model" aria-hidden="true">
      <div className="phone-orbit phone-orbit-one" />
      <div className="phone-orbit phone-orbit-two" />
      <div className="phone-hardware-button phone-hardware-button-left" />
      <div className="phone-hardware-button phone-hardware-button-right" />
      <div className="phone-frame">
        <div className="phone-camera-bar" />
        <div className="phone-screen">
          <div className="phone-status-row">
            <span>9:41</span>
            <span>LTE 82%</span>
          </div>
          <div className="phone-brand-row">
            <img src={navLogo} alt="" />
            <span>The Virtual Clinic</span>
          </div>
          <div className="phone-visit-card">
            <div>
              <span>Private visit</span>
              <strong>Today, 2:30 PM</strong>
            </div>
            <Video />
          </div>
          <div className="phone-care-card">
            <div className="phone-care-icon">
              <HeartPulse />
            </div>
            <div>
              <span>Wellness check-in</span>
              <strong>Ready when you are</strong>
            </div>
          </div>
          <div className="phone-metric-grid">
            <div>
              <Activity />
              <span>Care plan</span>
              <strong>Active</strong>
            </div>
            <div>
              <ShieldCheck />
              <span>Privacy</span>
              <strong>Secure</strong>
            </div>
          </div>
          <div className="phone-calendar-strip">
            <CalendarDays />
            <span>Next appointment confirmed</span>
          </div>
        </div>
      </div>
    </div>
  );
}
