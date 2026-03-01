import {
  HeroSection,
  Greeting,
  Name,
  Tagline,
  ScrollIndicator,
} from "./Hero.styles";

function Hero() {
  return (
    <HeroSection>
      <Greeting>Hi, I'm</Greeting>
      <Name>Daniel Dyrnes</Name>
      <Tagline>
        Front-end development student at Noroff, building modern web experiences
        with React &amp; TypeScript.
      </Tagline>
      <ScrollIndicator>
        <span>Scroll to explore</span>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </ScrollIndicator>
    </HeroSection>
  );
}

export default Hero;
