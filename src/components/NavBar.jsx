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
              <div className="relative flex h-16 justify-between">
                <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
                  <DisclosureButton className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500">
                    <span className="sr-only">{t("open_menu")}</span>
                    <MenuIcon className="block h-6 w-6" aria-hidden="true" />
                  </DisclosureButton>
                </div>
                <div className="flex flex-1 items-center justify-center  sm:items-stretch sm:justify-start">
                  <div className="flex flex-shrink-0 items-center pr-20">
                    <img
                      className="block h-8 w-auto lg:hidden"
                      src={logo}
                      alt="TreesAI logo"
                    />
                    <div className="flex items-baseline ">
                      <img
                        className="hidden h-6 w-auto lg:block pr-1"
                        src={logo}
                        alt="TreesAI logo"
                      />
                      <h3>.{t("nav_title")}</h3>
                    </div>
                  </div>
                  <div className="hidden sm:flex sm:space-x-8">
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
            </div>

            <DisclosurePanel className="sm:hidden px-4 py-2 space-y-1">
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
