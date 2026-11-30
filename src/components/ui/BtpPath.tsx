interface BtpPathProps {
  className?: string;
}

export default function BtpPath({ className = "" }: BtpPathProps) {
  return (
    <svg
      className={`btp-path-svg ${className}`}
      viewBox="0 0 1200 360"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        className="btp-path-muted"
        d="M10 230 C155 230 140 72 300 72 C450 72 435 286 595 286 C755 286 742 112 900 112 C1038 112 1044 220 1190 220"
      />
      <path
        className="btp-path-active"
        d="M10 230 C155 230 140 72 300 72 C450 72 435 286 595 286 C755 286 742 112 900 112 C1038 112 1044 220 1190 220"
      />
    </svg>
  );
}
