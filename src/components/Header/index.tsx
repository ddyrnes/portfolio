import {
  HeaderWrapper,
  HeaderInner,
  Logo,
  Nav,
  NavLink,
  ContactButton,
} from "./Header.styles";

function Header() {
  return (
    <HeaderWrapper>
      <HeaderInner>
        <Logo href="#">
          daniel<span>.</span>
        </Logo>
        <Nav>
          <NavLink href="#projects">Projects</NavLink>
          <NavLink href="#contact">Contact</NavLink>
          <ContactButton href="https://github.com/ddyrnes" target="_blank" rel="noopener noreferrer">
            GitHub
          </ContactButton>
        </Nav>
      </HeaderInner>
    </HeaderWrapper>
  );
}

export default Header;
