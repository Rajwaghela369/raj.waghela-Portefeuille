export default function RouteRail({ reverse = false }) {
  return (
    <div
      className={"route-rail" + (reverse ? " reverse" : "")}
      aria-hidden="true"
    >
      <span className="route-tap" />
      <i className="route-bot">
        <b />
      </i>
      <span className="route-tap" />
      <span className="route-tap" />
    </div>
  );
}
