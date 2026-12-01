import { createSanityQueryHandler, publicSanityConfig } from "../server/sanity-proxy.js";

export default createSanityQueryHandler(publicSanityConfig(process.env));
