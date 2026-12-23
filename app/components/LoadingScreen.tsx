/**
 * Quick loading screen that matches the Bebop app's startup screen
 * (Shared/LibraryLoadingView.swift): brand gradient top to bottom, the white
 * Bebop mark at 224pt with a soft white glow, a translucent interior that fills solid white from the bottom up, and a gentle 3D sway.
 *
 * It is plain HTML + CSS, so it works with static export and removes itself
 * even when JavaScript is off or fails: the overlay animation ends with
 * visibility: hidden. prefers-reduced-motion turns off the sway.
 */
const MARK_PATH =
  "M0 170.444 L0 85.222 L73.805 42.611 L147.609 0 L221.414 42.611 L295.218 85.222 " +
  "L295.218 170.444 L221.414 213.055 L295.218 255.667 L295.218 340.889 L221.414 383.5 " +
  "L147.609 426.111 L73.805 383.5 L0 340.889 L0 255.667 Z";

export function LoadingScreen() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="loader-stack">
        <div className="loader-mark">
          <div className="loader-glow" />
          <div className="loader-sway">
            <svg viewBox="0 0 295.218 426.111" width="155.2" height="224" focusable="false">
              <defs>
                <clipPath id="bebop-loader-clip">
                  <path d={MARK_PATH} />
                </clipPath>
              </defs>
              <path d={MARK_PATH} fill="#ffffff" fillOpacity={0.12} />
              <g clipPath="url(#bebop-loader-clip)">
                <rect className="loader-fill" x="0" y="0" width="295.218" height="426.111" fill="#ffffff" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
