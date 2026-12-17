import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import {
  HOME_ACTION_INK,
  HOME_BANNER,
  HOME_HEADING,
  HOME_INNER,
  HOME_SECTION,
} from "./home-styles";

/** Home page's invitation for restaurant owners to sign up. */
export function PartnerCtaSection() {
  return (
    <section aria-label="Pou patnè" className={HOME_SECTION}>
      <div className={`${HOME_INNER} ${HOME_BANNER}`}>
        <div className="flex flex-col items-start justify-center p-[clamp(2rem,5vw,4rem)]">
          <h2 className={HOME_HEADING}>Ou gen yon restoran?</h2>
          <p className="mb-6 mt-3.5 max-w-[38ch] text-[1.0625rem] leading-relaxed">
            Mete meni ou sou NK Deliveri epi jwenn plis kliyan nan Gonaïves.
          </p>
          <Link to="/auth/register" className={HOME_ACTION_INK}>
            Enskri restoran ou <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
        <img
          src="/chef.jpg"
          alt="Chèf restoran ak yon tablèt"
          width={1024}
          height={768}
          loading="lazy"
          className="h-[260px] w-full object-cover object-[50%_15%] lg:h-[380px]"
        />
      </div>
    </section>
  );
}
