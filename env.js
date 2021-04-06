import { Platform } from "react-native"

import active from "./active.env"

const envs = {
  stage: {
    BASE_URL: "https://c74dd5350576.ngrok.io"
  },
  prod: {
    BASE_URL: "https://c74dd5350576.ngrok.io"
  },
  dev: {
    // BASE_URL: "https://c74dd5350576.ngrok.io"
    BASE_URL: "http://dd2ef6c91404.ngrok.io"
  },
};

export default envs[active];