import { Link } from "react-router";
import styled from "styled-components";

interface HeaderInterface {
    className?: string
}

const HeaderContainer = ({ className } : HeaderInterface) => {
  return (
    <div className={className}>
      <Link to="/">В начало</Link>
    </div>
  );
};

export const Header = styled(HeaderContainer)`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 130px;
  

  a {
    text-decoration: none;
    font-size: 30px;
    color: red;
    font-weight: 500;
    margin: 0 10px 0 0;
    transition: .2s;
    opacity: .1;
  }

  a:hover {
    opacity: 1;
    font-size: 34px;
    transition: .2s;
    font-weight: 700;
    color: white;

  }
`;
