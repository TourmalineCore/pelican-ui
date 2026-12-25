import { Seo } from "@/src/common/types";
import Head from "next/head";
import { PropsWithChildren } from "react";

export function SeoHead({
  metaTitle,
  metaDescription,
  metaKeywords,
  image,
  children,
}: PropsWithChildren<Seo>) {
  return (
    <Head>
      <title>{metaTitle}</title>
      {metaDescription && (
        <meta
          name="description"
          content={metaDescription}
        />
      )}
      {metaKeywords && (
        <meta
          name="keywords"
          content={metaKeywords}
        />
      )}
      <meta
        property="og:title"
        content={metaTitle}
      />
      {metaDescription && (
        <meta
          property="og:description"
          content={metaDescription}
        />
      )}
      {image && (
        <>
          <meta
            property="og:image"
            content={image.src}
          />
        </>
      )}
      {children}
    </Head>
  );
}
