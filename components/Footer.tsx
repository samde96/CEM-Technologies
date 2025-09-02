import { FaLocationArrow } from "react-icons/fa6";
import { FaGithub, FaInstagram, FaLinkedin, FaTiktok } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import MagicButton from "./MagicButton";

const Footer = () => {
  return (
    <footer className="w-full pb-10 mb-[100px] md:mb-5" id="contact">
      {/* background grid */}
      <div className="flex flex-col items-center">
        <h1 className="heading lg:max-w-[45vw]">
          Ready to take <span className="text-orange">your</span> digital
          presence to the next level?
        </h1>
        <p className="text-white-200 md:mt-10 my-5 text-center">
          Reach out to me today and let&apos;s discuss how I can help you
          achieve your goals.
        </p>
        <a href="mailto:creativeaglemedia@gmail.com">
          <MagicButton
            title="Let's get in touch"
            icon={<FaLocationArrow className="text-orange" />}
            position="right"
          />
        </a>
      </div>
      <div className="flex mt-10 md:flex-row flex-col justify-between items-center">
        <p className=" md:text-base text-sm md:font-normal font-light italic">
          Copyright © 2025 CEM Technologies
        </p>
        <p className="italic sm: text-sm lg: text-normal">
          Contact Us- Creative Eagle Media: +254790 220 453
        </p>

        <div className="m-8 flex items-center justify-center gap-4 text-2xl">
          <a
            href="https://www.linkedin.com/in/samuel-maina-509655277"
            target="_blank"
            rel="noopener noreferer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://www.github.com/in/samdev614"
            target="_blank"
            rel="noopener noreferer"
            aria-label="Github"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.instagram.com/in/graphix2030"
            target="_blank"
            rel="noopener noreferer"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>

          <a
            href="https://www.twitter.com/in/waweru_sam41738"
            target="_blank"
            rel="noopener noreferer"
            aria-label="Twitter"
          >
            <FaSquareXTwitter />
          </a>
          <a
            href="https://www.tiktok.com/@samcreatives610"
            target="_blank"
            rel="noopener noreferer"
            aria-label="TiKTok"
          >
            <FaTiktok />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
