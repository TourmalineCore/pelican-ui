import "maplibre-gl/dist/maplibre-gl.css";
import "@tourmalinecore/amir-map/styles.css";

import { AmirMap } from "@tourmalinecore/amir-map";
import { GetServerSideProps, GetServerSidePropsContext } from "next";
import { useState } from "react";
import { LoaderContent } from "@/src/components/globals/Loader/components/LoaderContent";

export default function AmirMapPage({
  imagesCdnUrl,
  tilesCdnUrl,
  dataCdnUrl,
}: {
  imagesCdnUrl: string;
  tilesCdnUrl: string;
  dataCdnUrl: string;
}) {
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
          imagesCdnUrl={imagesCdnUrl}
          tilesCdnUrl={tilesCdnUrl}
          dataCdnUrl={dataCdnUrl}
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

  if (secret !== process.env.AMIR_MAP_SECRET) {
    return {
      notFound: true,
    };
  }

  const {
    CDN_ENABLED,
    CDN_DOMAIN,
  } = process.env;

  const host = CDN_ENABLED === `true` && CDN_DOMAIN ? `https://${CDN_DOMAIN}` : ``;

  // eslint-disable-next-line no-console
  console.log(`CDN_ENABLED`, CDN_ENABLED);
  // eslint-disable-next-line no-console
  console.log(`CDN_DOMAIN`, CDN_DOMAIN);
  // eslint-disable-next-line no-console
  console.log(`AMIR_MAP_IMAGES_HASH`, process.env.AMIR_MAP_IMAGES_HASH);
  // eslint-disable-next-line no-console
  console.log(`AMIR_MAP_TILES_HASH`, process.env.AMIR_MAP_TILES_HASH);
  // eslint-disable-next-line no-console
  console.log(`AMIR_MAP_DATA_HASH`, process.env.AMIR_MAP_DATA_HASH);

  return {
    props: {
      imagesCdnUrl: `${host}/_v/${process.env.AMIR_MAP_IMAGES_HASH}`,
      tilesCdnUrl: `${host}/_v/${process.env.AMIR_MAP_TILES_HASH}`,
      dataCdnUrl: `${host}/_v/${process.env.AMIR_MAP_DATA_HASH}`,
    },
  };
};

AmirMapPage.getLayout = (page: React.ReactNode) => page;
