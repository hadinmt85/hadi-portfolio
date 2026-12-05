export function Background() {
  return (
    <div aria-hidden className="site-bg">
      <div className="solar-system" aria-hidden="true">
        <div className="solar-stars" />
        <div className="solar">
          <div className="solar-sun" />
          {Array.from({ length: 5 }, (_, index) => (
            <div key={index} className={`solar-orbit solar-orbit-${index + 1}`}>
              <span className={`solar-planet solar-planet-${index + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
