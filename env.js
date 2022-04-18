import active from "./active.env"

const envs = {
  stage: {
    BASE_URL: "http://delivery.presales.axetacloud.ru/"
  },
  prod: {
    BASE_URL: "https://c74dd5350576.ngrok.io"
  },
  dev: {
    // BASE_URL: "https://c74dd5350576.ngrok.io"
    BASE_URL: "http://86116cf4754c.ngrok.io"
  },
};

export default envs[active];