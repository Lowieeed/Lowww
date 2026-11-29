import { loadFont } from "@remotion/fonts";
import {
  AbsoluteFill,
  Easing,
  Img,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Same fonts as the website (assets/fonts, SIL Open Font License)
const doto = "Doto";
const archivo = "Archivo";
loadFont({ family: doto, url: staticFile("fonts/doto-latin-900-normal.woff2"), weight: "900" });
loadFont({
  family: archivo,
  url: staticFile("fonts/archivo-latin-standard-normal.woff2"),
  weight: "100 900",
  stretch: "62% 125%",
});

// Same tokens as the website (assets/style.css), sampled from Lhouei's portrait
const TEXT = "#EDE3D3";
const DIM = "#C9B79E";
const AMBER = "#FFB21E";
const RED = "#E0412F";
const UNLIT = "#24170C"; // an LED that is switched off

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type BoardIntroProps = {
  readonly headline: string;
  readonly name: string;
  readonly role: string;
  readonly status: string;
};

/**
 * The website hero, powering on. The last frame matches the hero on the site,
 * so the video can hand off to the live page without a cut.
 */
export const BoardIntro: React.FC<BoardIntroProps> = ({ headline, name, role, status }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <PowerOn>
        <DotPitch />
        <Portrait />
        <AbsoluteFill style={{ left: 150, top: 0, width: 1000, justifyContent: "center" }}>
          <Headline text={headline} />
          <NameBlock name={name} role={role} />
          <Tally text={status} />
        </AbsoluteFill>
      </PowerOn>
    </AbsoluteFill>
  );
};

/** The screen opens from a thin horizontal line, like the board switching on. */
const PowerOn: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inset = interpolate(frame, [0.15 * fps, 0.9 * fps], [49.6, 0], { ...clamp, easing: ease });
  return (
    <AbsoluteFill
      style={{
        clipPath: `inset(${inset}% 0 ${inset}% 0)`,
        filter: `brightness(${interpolate(frame, [0.15 * fps, 1.1 * fps], [3, 1], clamp)})`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Unlit LEDs across the whole screen, so the black reads as a board, not a void. */
const DotPitch: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(circle at 50% 50%, #17110D 2px, transparent 2.6px) 0 0 / 10px 10px`,
    }}
  />
);

/** Lhouei in LED dots, scanning in top to bottom in 24 rows, settling from overexposed. */
const Portrait: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scan = interpolate(frame, [1.3 * fps, 2.5 * fps], [0, 1], clamp);
  const rows = Math.floor(scan * 24) / 24;
  return (
    <Img
      name="Portrait"
      src={staticFile("lhouei-led.webp")}
      style={{
        position: "absolute",
        top: 0,
        right: 0,
        width: 900,
        height: 1080,
        objectFit: "cover",
        objectPosition: "50% 40%",
        maskImage: "linear-gradient(to right, transparent, #000 22%)",
        clipPath: `inset(0 0 ${(1 - rows) * 100}% 0)`,
        filter: `brightness(${interpolate(frame, [1.3 * fps, 3 * fps], [2.4, 1], { ...clamp, easing: ease })}) saturate(${interpolate(frame, [1.3 * fps, 3 * fps], [0, 1], { ...clamp, easing: ease })})`,
      }}
    />
  );
};

/** Each character lights up in turn: a white-hot flash, then amber. Unlit ones stay faintly visible. */
const Headline: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const start = 0.8 * fps;
  const perChar = 2; // frames
  return (
    <Interactive.Div
      name="Headline"
      style={{
        fontFamily: doto,
        fontWeight: 900,
        fontSize: 128,
        lineHeight: 1,
        textTransform: "uppercase",
        maxWidth: "11ch",
        letterSpacing: "0.01em",
      }}
    >
      {[...text].map((ch, i) => {
        const age = frame - (start + i * perChar);
        const lit = age >= 0;
        const flash = age >= 0 && age < 3;
        return (
          <span
            key={i}
            style={{
              color: flash ? "#FFF1CF" : lit ? AMBER : UNLIT,
              textShadow: lit ? `0 0 ${flash ? 30 : 20}px rgba(255,178,30,${flash ? 0.8 : 0.4})` : "none",
            }}
          >
            {ch}
          </span>
        );
      })}
    </Interactive.Div>
  );
};

const NameBlock: React.FC<{ name: string; role: string }> = ({ name, role }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Interactive.Div
      name="Name and role"
      style={{
        marginTop: 44,
        opacity: interpolate(frame, [2.4 * fps, 3 * fps], [0, 1], clamp),
        translate: interpolate(frame, [2.4 * fps, 3.1 * fps], ["0px 24px", "0px 0px"], { ...clamp, easing: ease }),
      }}
    >
      <div
        style={{
          fontFamily: archivo,
          fontWeight: 800,
          fontStretch: "125%",
          fontSize: 44,
          letterSpacing: "0.02em",
          textTransform: "uppercase",
          color: TEXT,
        }}
      >
        {name}
      </div>
      <div style={{ fontFamily: archivo, fontSize: 36, color: DIM, marginTop: 6 }}>{role}</div>
    </Interactive.Div>
  );
};

/** The red tally light: blinks twice, then stays on. */
const Tally: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame - 3.2 * fps;
  const on = t >= 0 && !(t >= 4 && t < 8) && !(t >= 12 && t < 16);
  return (
    <Interactive.Div
      name="Tally"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 18,
        marginTop: 56,
        fontFamily: doto,
        fontWeight: 900,
        fontSize: 40,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        color: on ? RED : UNLIT,
        textShadow: on ? "0 0 16px rgba(224,65,47,.6)" : "none",
      }}
    >
      <div
        style={{
          width: 20,
          height: 20,
          borderRadius: "50%",
          backgroundColor: on ? RED : UNLIT,
          boxShadow: on ? "0 0 10px 2px rgba(224,65,47,.8), 0 0 36px rgba(224,65,47,.5)" : "none",
        }}
      />
      {text}
    </Interactive.Div>
  );
};
