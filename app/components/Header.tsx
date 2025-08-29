"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const Header = () => {
    const [showMenu, setShowMenu] = useState(false);

  return (
    <header className="">
      <div className="mx-auto flex h-16 max-w-screen-xl justify-between items-center gap-8 px-4 sm:px-6 lg:px-8 relative">
        <Link className="block bg-gradient-to-r from-orange-500 via-indigo-500 to-green-500 text-transparent bg-clip-text font-bold text-3xl" href="/">
          <span className="sr-only">Home</span>
          Acceuil
        </Link>
        <nav
          aria-label="Global"
          className={`${showMenu ? "flex" : "hidden"} lg:flex bg-none`}
        >
          <ul className="flex flex-col lg:flex-row items-center gap-9 text-sm absolute top-full left-0 lg:relative z-10 w-full border-t-2 border-slate-300 py-2 md:py-0 md:border-0 ">

            <li>
              <Link
                className="text-gray-700 transition hover:text-gray-700/75 font-bold text-lg"
                href="/rendez-vous"
              >
                rendez-vous
              </Link>
            </li>

            <li>
              <Link
                className=" text-lg text-gray-700 transition hover:text-gray-700/75 font-bold"
                href="/dossier"
              >
                Dossier
              </Link>
            </li>
            <li>
              <Link
                className="text-lg text-gray-700 transition hover:text-gray-700/75 font-bold"
                href="/recommendation"
              >
                Recommendation
              </Link>
            </li>
          </ul>
        </nav>

        <button
          onClick={() => setShowMenu(!showMenu)}
          className="block rounded bg-gray-100 p-2.5 text-gray-600 transition hover:text-gray-600/75 md:hidden"
        >
          <span className="sr-only">Toggle menu</span>
          {/* <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg> */}
        </button>
      </div>

   
    </header>
  );
};
export default Header;
