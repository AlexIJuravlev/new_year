import styled from "styled-components";

interface ToastInterface {
  className?: string;
}

const ToastContainer = ({ className }: ToastInterface) => {

    const words = localStorage.getItem("words")

    const wordArray = words ? JSON.parse(words) : []

    

  return (
    <div className={className}>
      <h1>С новый годом!</h1>
      <div className="text">
        <p>
            {wordArray[0]} и {wordArray[1]} Дедушка Мороз! Все {wordArray[3]} и {wordArray[4]} гости в этом {wordArray[5]} зале с {wordArray[6]}нетерпением ожидают твоего {wordArray[7]} прихода. Новый год – это самый {wordArray[8]} праздник в году. Мы с {wordArray[0]} настроением будем петь для тебя {wordArray[1]} песни, танцевать {wordArray[2]} танцы! Наконец-то наступит {wordArray[3]} Новый Год! Как не хочется говорить о {wordArray[4]} работе. Но мы обещаем, что будем {wordArray[5]} работать и получать {wordArray[6]} зарплату. Так что открывай поскорее свой {wordArray[7]} мешок и вручай нам {wordArray[8]}подарки. С уважением к тебе, {wordArray[1]} тётеньки и {wordArray[0]} дяденьки.
        </p>
      </div>
    </div>
  );
};

export const Toast = styled(ToastContainer)`

h1{
    display: flex;
    align-items: center;
    justify-content: center;
}



.text{
    display: flex;
    align-items: center;
    width: 650px;
    font-size: 30px;
    font-weight: 600;
    font-family: "Miama", Arial, sans-serif;
}

`;
