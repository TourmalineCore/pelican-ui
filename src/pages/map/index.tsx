import "maplibre-gl/dist/maplibre-gl.css";
import "@tourmalinecore/amir-map/styles.css";

import { AmirMap } from "@tourmalinecore/amir-map";
import { GetServerSideProps } from "next";
import { useState } from "react";
import { LoaderContent } from "@/src/components/globals/Loader/components/LoaderContent";
import { SeoHead } from "@/src/components/globals/SeoHead/SeoHead";
import { AppRoute } from "@/src/common/enum";

const MAP_PAGE_TITLE = `Интерактивная карта Челябинского зоопарка`;
const MAP_PAGE_DESCRIPTION = `Найдите любимых животных, павильоны, кафе и зоны отдыха на карте Челябинского зоопарка. Спланируйте прогулку с учётом доступности территории.`;
const MAP_PAGE_KEYWORDS = [
  `карта Челябинского зоопарка`,
  `интерактивная карта Челябинского зоопарка`,
  `схема Челябинского зоопарка`,
  `план Челябинского зоопарка`,
  `карта Челябинского зоопарка с животными`,
  `расположение животных`,
  `расположение вольеров`,
  `павильоны Челябинского зоопарка`,
  `навигация по Челябинскому зоопарку`,
  `территория Челябинского зоопарка`,
  `доступная среда в Челябинском зоопарке`,
].join(`, `);

export default function AmirMapPage({
  imagesCdnUrl,
  tilesCdnUrl,
  dataCdnUrl,
  frontendUrl,
}: {
  imagesCdnUrl: string;
  tilesCdnUrl: string;
  dataCdnUrl: string;
  frontendUrl: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);

  return (
    <main>
      <SeoHead
        metaTitle={MAP_PAGE_TITLE}
        metaDescription={MAP_PAGE_DESCRIPTION}
        metaKeywords={MAP_PAGE_KEYWORDS}
        image={{
          src: `${frontendUrl}/images/map/map-preview-v1.jpg`,
        }}
      />
      <h1 className="amir-map__title">{MAP_PAGE_TITLE}</h1>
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
          onClose={() => window.location.href = AppRoute.HOME}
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
    </main>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  const host = process.env.CDN_ENABLED === `true` && process.env.CDN_DOMAIN ? `https://${process.env.CDN_DOMAIN}` : ``;

  return {
    props: {
      imagesCdnUrl: `${host}/_v/${process.env.AMIR_MAP_IMAGES_HASH}`,
      tilesCdnUrl: `${host}/_v/${process.env.AMIR_MAP_TILES_HASH}`,
      dataCdnUrl: `${host}/_v/${process.env.AMIR_MAP_DATA_HASH}`,
      frontendUrl: process.env.FRONTEND_URL,
    },
  };
};

AmirMapPage.getLayout = (page: React.ReactNode) => page;
