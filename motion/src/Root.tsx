import { Composition } from "remotion";
import { BoardIntro } from "./BoardIntro";
import { Ident } from "./Ident";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BoardIntro"
        component={BoardIntro}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          headline: "Motion that feels expensive.",
          name: "Lhouei Amion",
          role: "Motion designer and art director, Philippines",
          status: "Open for projects",
        }}
      />
      <Composition
        id="Ident"
        component={Ident}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          name1: "Lhouei",
          name2: "Amion",
          role: "Motion design & art direction",
        }}
      />
    </>
  );
};
