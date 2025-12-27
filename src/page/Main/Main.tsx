import { Link } from "react-router";
import styled from "styled-components";

interface MainInterface {
  className?: string;
}

const MainContainer = ({ className }: MainInterface) => {
  return (
    <div className={className}>
      <Link to="/sea_board">Морской бой</Link>
      <Link to="/toast">Прилагательные</Link>
      <Link to="/meloman">Меломан</Link>
    </div>
  );
};

export const Main = styled(MainContainer)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
    margin-top: 200px;

  a{
    width: 20%;
    height: 200px;
    background-color: #850202;
    opacity: .5;
    color: white;
    display: flex;
    justify-content: center;
    align-items: center;
    text-decoration: none;
    transition: all .2s;
  }

  a:hover{
    transition: all .2s;
    opacity: .8;
    border-radius: 10px;
    font-size: 25px;
  }
`;
