import { loadFont } from "@remotion/fonts";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Fonts live in public/fonts (SIL Open Font License), so renders work offline
const syne = "Syne";
const inter = "Inter";
loadFont({ family: syne, url: staticFile("fonts/syne-latin-800-normal.woff2"), weight: "800" });
loadFont({ family: inter, url: staticFile("fonts/inter-latin-400-normal.woff2"), weight: "400" });

// Same tokens as the website (assets/style.css)
const PAPER = "#F2F1EE";
const FRAME = "#1C1C1C";
const ACCENT = "#D85A30";

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type IdentProps = {
  readonly name1: string;
  readonly name2: string;
  readonly role: string;
};

/** The gallery card opens to full screen, then the name rises in. */
export const Ident: React.FC<IdentProps> = ({ name1, name2, role }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: PAPER }}>
      <GalleryFrame />
      <NameLine text={name1} delay={1.6} top={560} />
      <NameLine text={name2} delay={1.75} top={760} />
      <Role text={role} />
      <Playhead />
    </AbsoluteFill>
  );
};

const GalleryFrame: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  return (
    <Interactive.Div
      name="Gallery frame"
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        translate: "-50% -50%",
        backgroundColor: FRAME,
        opacity: interpolate(frame, [0, 0.4 * fps], [0, 1], clamp),
        width: interpolate(frame, [0.5 * fps, 1.7 * fps], [560, width], { ...clamp, easing: ease }),
        height: interpolate(frame, [0.5 * fps, 1.7 * fps], [350, height], { ...clamp, easing: ease }),
        borderRadius: interpolate(frame, [0.5 * fps, 1.7 * fps], [14, 0], { ...clamp, easing: ease }),
      }}
    />
  );
};

const NameLine: React.FC<{ text: string; delay: number; top: number }> = ({ text, delay, top }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    // The outer box is a mask, so the word rises out of an invisible line
    <div style={{ position: "absolute", left: 120, top, overflow: "hidden", paddingBottom: 20 }}>
      <Interactive.Div
        name={`Name: ${text}`}
        style={{
          fontFamily: syne,
          fontWeight: 800,
          fontSize: 240,
          lineHeight: 0.9,
          letterSpacing: "-0.035em",
          color: PAPER,
          translate: interpolate(frame, [delay * fps, (delay + 1) * fps], ["0px 110%", "0px 0%"], {
            ...clamp,
            easing: ease,
          }),
        }}
      >
        {text}
      </Interactive.Div>
    </div>
  );
};

const Role: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Interactive.Div
      name="Role"
      style={{
        position: "absolute",
        left: 128,
        top: 140,
        fontFamily: inter,
        fontSize: 44,
        color: "rgba(242,241,238,0.72)",
        opacity: interpolate(frame, [2.4 * fps, 3 * fps], [0, 1], clamp),
        translate: interpolate(frame, [2.4 * fps, 3 * fps], ["0px 16px", "0px 0px"], { ...clamp, easing: ease }),
      }}
    >
      {text}
    </Interactive.Div>
  );
};

/** Thin accent line that runs the length of the clip, like a playhead. */
const Playhead: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  return (
    <Interactive.Div
      name="Playhead"
      style={{
        position: "absolute",
        left: 0,
        bottom: 0,
        height: 8,
        backgroundColor: ACCENT,
        opacity: interpolate(frame, [1.6 * fps, 2 * fps], [0, 1], clamp),
        width: `${interpolate(frame, [1.6 * fps, durationInFrames], [0, 100], clamp)}%`,
      }}
    />
  );
};
