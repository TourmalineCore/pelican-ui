import "maplibre-gl/dist/maplibre-gl.css";
import "@tourmalinecore/amir-map/styles.css";

import { AmirMap } from "@tourmalinecore/amir-map";
import { GetServerSideProps, GetServerSidePropsContext } from "next";
import { useState } from "react";
import { LoaderContent } from "@/src/components/globals/Loader/components/LoaderContent";

export default function AmirMapPage() {
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);

  return (
    <>
      <div
        className="amir-map"
        style={{
          visibility: loaded ? `visible` : `hidden`,
          opacity: loaded ? 1 : 0,
          transition: `opacity 0.3s`,
        }}
      >
        <AmirMap
          onLoaded={setLoaded}
          onProgress={setProgress}
        />
      </div>
      {!loaded && (
        <>
          <LoaderContent />
          <div
            className="amir-map__progress"
          >
            {progress}
            %
          </div>
        </>
      )}
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async (context: GetServerSidePropsContext) => {
  const {
    secret,
  } = context.query;

  const expectedSecret = process.env.AMIR_MAP_SECRET;

  if (secret !== expectedSecret) {
    return {
      notFound: true,
    };
  }

  return {
    props: {},
  };
};

AmirMapPage.getLayout = (page: React.ReactNode) => page;
