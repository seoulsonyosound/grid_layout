import './App.css'

function HeaderContainer() {
  return <div className="header-container"></div>;
}

function HeaderContainer2() {
  return <div className="header-container2">
    <HeaderContainer2Content name="Theeanna Jether"/>
    <HeaderContainer2Content name="Alejos"/>
  </div>;
}

function HeaderContainer2Content(props) {
  return <div className="header-container2-content">{props.name}</div>;
}

function Header() {
  return <div className="header">
    <HeaderContainer />
    <HeaderContainer2 />
    <HeaderContainer />
  </div>;
}

function BodyContainer() {
  return <div className="body-container"></div>;
}

function BodyContainer2Content() {
  return <div className="body-container2-content"></div>;
}

function BodyContainer2() {
  return <div className="body-container2">
    <BodyContainer2Content />
    <BodyContainer2Content />
  </div>;
}

function Body() {
  return <div className="body">
    <BodyContainer />
    <BodyContainer2 />
  </div>;
}

function FooterContainer1() {
  return <div className="footer-container1"></div>;
}
function FooterContainer2(props) {
  return <div className="footer-container2">{props.text}</div>;
}

function Footer() {
  return <div className="footer">
    <FooterContainer1 />
    <FooterContainer2 text="C-PEITEL3"/>
    <FooterContainer2 text="IT3A"/>
    <FooterContainer1 />
  </div>;
}

function App() {
  return (
    <div className="container">
      <Header name="Theeanna Jether"/>
      <Body />
      <Footer name="Alejos"/>
    </div>
  )
}

export default App