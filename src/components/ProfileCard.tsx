import { TitleBar } from "./TitleBar";
import { PortraitPanel } from "./PortraitPanel";
import { InfoPanel } from "./InfoPanel";

export function ProfileCard() {
  return (
    <article className="profile-card w-full">
      <div className="ambient" aria-hidden="true">
        {Array.from({ length: 10 }, (_, index) => <i className={`particle particle-${index}`} key={index} />)}
      </div>
      <TitleBar />
      <div className="panel-grid relative grid gap-5 min-[900px]:grid-cols-[minmax(0,446fr)_minmax(0,666fr)]">
        <PortraitPanel />
        <InfoPanel />
      </div>
    </article>
  );
}
