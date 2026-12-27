import type { Config } from "vike/types";
import { getErrorPageMeta } from "../../utils/pageSeo.ts";

const meta = getErrorPageMeta();

const config: Config = {
  lang: meta.lang,
  title: meta.title,
  description: meta.description,
  image: meta.image,
};

export default config;
