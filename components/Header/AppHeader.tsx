import React from "react";
import Head from "next/head";

type Props = {
  title?: string;
  desc?: string;
  keywords?: string;
};

// "Professional web developer Jibreel Bornat showcasing e-commerce website development skills. Contact for custom websites at affordable prices."
const defaultDesc =
  "Portfolio website showcasing e-commerce development by Jibreel Bornat. Professional web developer offering custom websites at affordable prices. Contact: jibreelebornat@gmail.com";
const defaultKeywords =
  "Jibreel Bornat, Web Developer, E-commerce Development, Custom Websites, NextJS, React, Portfolio";

const AppHeader: React.FC<Props> = ({
  title = "Jibreel Bornat - Web Developer Portfolio",
  desc = defaultDesc,
  keywords = defaultKeywords,
}) => {
  return (
    <Head>
      <title>{title}</title>

      <meta content={desc} name="description" key="description" />
      <meta content={keywords} name="keywords" key="keywords" />
      <meta property="og:description" content={desc} key="og_description" />
      <meta property="og:title" content={title} key="og_title" />
      <meta name="twitter:title" content={title} key="twitter_title" />
      <meta
        name="twitter:description"
        content={desc}
        key="twitter_description"
      />
    </Head>
  );
};

export default AppHeader;
