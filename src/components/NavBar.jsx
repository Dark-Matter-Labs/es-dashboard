import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import { Link } from "react-scroll";
import { useTranslation } from "react-i18next";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import LangSwitcher from "./LangSwitcher";
import logo from "../assets/logo.svg";

const SECTIONS = [
  { id: "comp", label: "scenario_comp" },
  { id: "analysis", label: "scenario_analysis" },
  { id: "contact", label: "contact" },
];

export default function NavBar() {
  const { t } = useTranslation();

  return (
    <Disclosure as="nav" className="bg-white border sticky top-0 z-50 ">
      {({ open, close }) => {
        const MenuIcon = open ? XMarkIcon : Bars3Icon;
        return (
          <>
            <div className="global-margin px-2 border-b-2 border-b-dark-wood-800">
              <div className="flex h-16 items-center gap-3 xl:items-stretch xl:gap-0">
                <DisclosureButton className="xl:hidden shrink-0 rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500">
                  <span className="sr-only">{t("open_menu")}</span>
                  <MenuIcon className="block h-6 w-6" aria-hidden="true" />
                </DisclosureButton>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-0 xl:self-center xl:shrink-0 xl:pr-20">
                  <img
                    className="h-5 w-auto self-start sm:h-6 sm:self-auto sm:pr-1"
                    src={logo}
                    alt="TreesAI logo"
                  />
                  <h3 className="text-base sm:text-2xl min-[1400px]:text-3xl">
                    <span className="hidden sm:inline">.</span>
                    {t("nav_title")}
                  </h3>
                </div>
                <div className="hidden xl:flex xl:space-x-8">
                  {SECTIONS.map(({ id, label }) => (
                    <span
                      key={id}
                      className="border-transparent text-gray-500 medium-intro-sm inline-flex items-center border-b-2 px-1 pt-1 cursor-pointer"
                    >
                      <Link to={id} smooth duration={500}>
                        {t(label)}
                      </Link>
                    </span>
                  ))}
                  <span className="inline-flex items-center border-b-2 px-1 pt-1">
                    <LangSwitcher />
                  </span>
                </div>
              </div>
            </div>

            <DisclosurePanel className="xl:hidden px-4 py-2 space-y-1">
              {SECTIONS.map(({ id, label }) => (
                <Link
                  key={id}
                  to={id}
                  href={`#${id}`}
                  smooth
                  duration={500}
                  onClick={() => close()}
                  className="block py-2 medium-intro-sm text-gray-500"
                >
                  {t(label)}
                </Link>
              ))}
              <LangSwitcher />
            </DisclosurePanel>
          </>
        );
      }}
    </Disclosure>
  );
}
