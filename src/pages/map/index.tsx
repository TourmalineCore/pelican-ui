import "maplibre-gl/dist/maplibre-gl.css";
import "@tourmalinecore/amir-map/styles.css";

import { AmirMap } from "@tourmalinecore/amir-map";
import { GetServerSideProps, GetServerSidePropsContext } from "next";

export default function MapPage() {
  return <AmirMap />;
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
