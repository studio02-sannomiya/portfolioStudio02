import './App.css'
import DigitalClock from './components/DigitalClock'
import navList from './components/navigationList'
import Header from './components/header/Header'
import ListItem from './components/header/ListItem'
import Logo from './components/header/Logo'
import FirstView from './components/main/FirstView'
import MainArea from './components/main/MainArea'
import MainSection from './components/main/MainSection'
import SectionCardBox from './components/main/SectionCardBox'
import SectionCardItem from './components/main/SectionCardItem'
import Navigation from './components/header/Navigation'
import SectionArtBox from './components/main/SectionArtBox'
import ScrollTopButton from './components/ScrollTopButton'
import Footer from './components/footer/Footer'



function App() {
  return (
    <>
    <ScrollTopButton/>
      <Header>
        <Logo/>
        <Navigation src={navList}/>
      </Header>

      <MainArea>
        <FirstView />
        <DigitalClock/>

        <MainSection sectionHeaderText="セクション01" sectionClass="sec01">
          <SectionCardBox>
              <SectionCardItem cardHeader='メニュー１' catId="cat02"/> 
              <SectionCardItem cardHeader='メニュー2' catId="cat03"/> 
              <SectionCardItem cardHeader='メニュー3' catId="cat04"/> 
          </SectionCardBox>
        </MainSection>

        <MainSection sectionHeaderText="セクション02" sectionClass="sec02">
          <SectionArtBox>

          </SectionArtBox>
        </MainSection>
      </MainArea>

      <Footer/>
    </>
  )
}

export default App
