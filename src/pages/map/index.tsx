import "maplibre-gl/dist/maplibre-gl.css";
import "@tourmalinecore/amir-map/styles.css";

import { AmirMap } from "@tourmalinecore/amir-map";
import { GetServerSideProps, GetServerSidePropsContext } from "next";
import { useState } from "react";
import { LoaderContent } from "@/src/components/globals/Loader/components/LoaderContent";

export default function MapPage() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <div
        style={{
          visibility: loaded ? `visible` : `hidden`,
          opacity: loaded ? 1 : 0,
          transition: `opacity 0.3s`,
        }}
      >
        <AmirMap onLoaded={setLoaded} />
      </div>
      {!loaded && (
        <LoaderContent />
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

MapPage.getLayout = (page: React.ReactNode) => page;
