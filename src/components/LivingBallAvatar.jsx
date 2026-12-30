/**
 * Reusable Living Ball SVG avatar matching the exact in-game canvas ball
 * (glossy radial gradient, specular highlight, rosy cheeks, blinking eyes, and happy jump expression).
 */
export default function LivingBallAvatar({ className = 'w-10 h-10 sm:w-12 sm:h-12', isJumping = false }) {
  return (
    <div
      className={`rounded-full shadow-lg flex items-center justify-center ${className}`}
      style={{
        background: 'radial-gradient(circle at 32% 30%, #ff9b8f 0%, #e63935 45%, #9e1b1e 100%)',
        boxShadow: '0 6px 16px rgba(130, 30, 25, 0.32)',
      }}
    >
      <svg className="w-full h-full" viewBox="0 0 64 64" fill="none">
        {/* Specular highlight */}
        <ellipse
          cx="21"
          cy="19"
          rx="8.5"
          ry="4.8"
          transform="rotate(-32 21 19)"
          fill="rgba(255, 255, 255, 0.55)"
        />
        {/* Rosy blush cheeks */}
        <ellipse cx="16.5" cy="38.5" rx="5" ry="2.8" fill="rgba(255, 182, 193, 0.55)" />
        <ellipse cx="47.5" cy="38.5" rx="5" ry="2.8" fill="rgba(255, 182, 193, 0.55)" />

        {isJumping ? (
          /* Happy curved arc eyes (^ ^) + smile */
          <g stroke="#3d1514" strokeWidth="3" strokeLinecap="round" fill="none">
            <path d="M17.5 32.5 Q22.5 26 27.5 32.5" />
            <path d="M36.5 32.5 Q41.5 26 46.5 32.5" />
            <path d="M27.5 39.5 Q32 44.5 36.5 39.5" />
          </g>
        ) : (
          /* Cute blinking eyes with sparkle catchlights */
          <g className="ball-avatar-eyes">
            <ellipse cx="22.5" cy="31" rx="4.8" ry="5.8" fill="#fffdf9" />
            <circle cx="22.5" cy="31.5" r="2.8" fill="#2d1212" />
            <circle cx="21.3" cy="30" r="1.1" fill="rgba(255, 255, 255, 0.92)" />

            <ellipse cx="41.5" cy="31" rx="4.8" ry="5.8" fill="#fffdf9" />
            <circle cx="41.5" cy="31.5" r="2.8" fill="#2d1212" />
            <circle cx="40.3" cy="30" r="1.1" fill="rgba(255, 255, 255, 0.92)" />
          </g>
        )}
      </svg>
    </div>
  );
}
