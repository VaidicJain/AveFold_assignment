import { darkPortrait, lightPortrait } from "@/data/asciiPortrait";
import { profile } from "@/data/profile";

export function PortraitPanel() {
  return (
    <section className="panel portrait-panel relative flex min-w-0 flex-col" aria-labelledby="visual-heading">
      <div className="panel-heading flex items-center justify-between">
        <h2 id="visual-heading">{profile.visualHeading}</h2><span>{profile.visualIndex}</span>
      </div>
      <div className="portrait-stage relative flex items-center justify-center">
        <div className="portrait-art relative" role="img" aria-label={profile.portraitLabel}>
          {([["light", lightPortrait], ["dark", darkPortrait]] as const).map(([theme, lines]) => (
            <pre key={theme} className={`ascii-art ascii-${theme}`} aria-hidden="true">
              {lines.map((line, index) => (
                <span className="ascii-line" key={index} style={{ animationDelay: `${0.5 + index * 0.026}s` }}>{line}{index < 64 ? "\n" : ""}</span>
              ))}
            </pre>
          ))}
          <div className="scan-band" aria-hidden="true" />
        </div>
      </div>
      <div className="portrait-caption enter text-center" style={{ animationDelay: "2.6s" }}>
        <p className="profile-tag">{profile.tag}</p>
        <h3>{profile.portraitHeading}</h3>
        <p className="portrait-subtitle">{profile.portraitSubtitle}</p>
        <p className="command">{profile.command}<span className="command-cursor" aria-hidden="true" /></p>
      </div>
    </section>
  );
}
