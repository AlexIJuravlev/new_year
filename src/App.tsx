import { Route, Routes } from "react-router";
import { Header, Main, Meloman, SeaBoard, Toast } from "./page";
import styled from "styled-components";
import { Modal } from "./page/Toast/component";

function App() {
  const AppMain = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    margin: 0;
  `;

  const Page = styled.div`
    padding: 50px 0;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 1200px;
    
  `;

  return (
    <>
      <AppMain>
        <Header />
        <Page>
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/sea_board" element={<SeaBoard/>} />
            <Route path="/toast" element={<Modal/>} />
            <Route path="/good_toast" element={<Toast/>} />
            <Route path="/meloman" element={<Meloman/>} />
          </Routes>
        </Page>
      </AppMain>
    </>
  );
}

export default App;
