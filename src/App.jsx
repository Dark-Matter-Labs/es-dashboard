import { useTranslation } from "react-i18next";
import { Element } from "react-scroll";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import ScenarioComparison from "./components/ScenarioComparison";
import ScenarioAnalysis from "./components/ScenarioAnalysis";
import tncLogo from "./assets/TNC.jpg";

export default function App() {
  const { t } = useTranslation();

  return (
    <>
      <NavBar />
      <div className="global-margin ">
        <div className=" bg-white  rounded-lg p-6 space-y-6">
          <h1 className=" text-gray-800">{t("title")}</h1>
          <p className="text-gray-800 book-intro-sm max-w-4xl">
            {t("intro_text")}
          </p>
          <Element name="comp">
            <ScenarioComparison />
          </Element>
          <Element name="analysis">
            <ScenarioAnalysis />
          </Element>
        </div>
        <div className="py-10 px-4">
          <p className="medium-intro-sm">{t("data_source")}</p>
          <p className="my-4 text-gray-800 book-intro-sm max-w-5xl">
            {t("data_source_text")}
          </p>
          <p className="medium-intro-sm mt-10">{t("supported_by")}</p>
          <a
            href="https://www.nature.org/en-us/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              className="w-80"
              src={tncLogo}
              alt="TNC logo"
              width="960"
              height="481"
              loading="lazy"
            />
          </a>
        </div>
        <Element className="py-20" name="contact">
          <h3 className="text-gray-800 pb-4">{t("contact")}</h3>
          <p className="medium-intro-md pb-2">
            <a href="mailto:treesai@darkmatterlabs.org">
              treesai@darkmatterlabs.org
            </a>
          </p>
          <p className="medium-intro-md">
            <a href="mailto:jamie.chan@tnc.org">jamie.chan@tnc.org</a>
          </p>
        </Element>
      </div>
      <Footer />
    </>
  );
}
