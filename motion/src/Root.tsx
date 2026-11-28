import { Composition } from "remotion";
import { Ident } from "./Ident";

export const RemotionRoot: React.FC = () => {
  return (
    <>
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
