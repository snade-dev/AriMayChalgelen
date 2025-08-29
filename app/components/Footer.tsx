import Link from "next/link";

export default function Footer() {
    return (
      <div>
        
        <footer className="">
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
            
  
            <p className="mx-auto mt-6 max-w-md text-center leading-relaxed text-gray-500">
             Ari Mayi ! Tout droit réserver
            </p>
            <hr  className=" mt-4"/>
  
            <ul className="mt-6 flex flex-wrap justify-center gap-6 md:gap-8 lg:gap-12">
              <li>
                <Link
                  className="text-gray-700 transition hover:text-gray-700/75 font-bold"
                  href="/"
                >
                  Accueil
                </Link>
              </li>
  
  
              <li>
                <Link
                  className="text-gray-700 transition hover:text-gray-700/75 font-bold"
                  href="/rendez-vous"
                >
                  Rendez-vous
                </Link>
              </li>
  
              <li>
                <Link
                  className="text-gray-700 transition hover:text-gray-700/75 font-bold"
                  href="/dossier"
                >
                  Dossier
                </Link>
              </li>
              <li>
                <Link
                  className="text-gray-700 transition hover:text-gray-700/75 font-bold"
                  href="/dossier"
                >
                  Recommendation
                </Link>
              </li>
  
  
            </ul>
  
        
          </div>
        </footer>
      </div>
    );
  }
  