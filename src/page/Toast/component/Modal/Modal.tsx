import React, { useState } from "react";
import styled from "styled-components";
import backgraund from "../../../../img/d656579e25f11f0a6654affe89777e2_1.jpeg";
import { useNavigate } from "react-router";

interface ModalInterface {
  className?: string;
}

const ModalContaier = ({ className }: ModalInterface) => {
  const [words, setWords] = useState<string[]>(Array(9).fill(''));
  const navigator = useNavigate()


  const handleChange = (index: number, value: string) => {
    const newData = [...words];
    newData[index] = value;
    setWords(newData);
  };

  const saveForm = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("words", JSON.stringify(words));
    console.log(words);
    
    navigator('/good_toast')
  };

  return (
    <div className={className}>
      <div className="modal-box">
        <form className="modal-form" onSubmit={saveForm}>
          {words.map((word, index) => (
            <input
              key={index}
              type="text"
              value={word}
              onChange={({ target }) => handleChange(index, target.value)}
              placeholder={`Прилагательное номер ${index + 1}`}
            />
          ))}
          <button type="submit">Готово</button>
        </form>
      </div>
    </div>
  );
};

export const Modal = styled(ModalContaier)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 500;

  .modal-box {
    width: 450px;
    min-height: 600px;
    background-image: url(${backgraund});
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    display: flex;
    justify-content: center;
    border-radius: 10px;
  }
  .modal-form {
    display: flex;
    align-items: center;
    flex-direction: column;
    justify-content: center;
  }

  input {
    width: 250px;
    height: 20px;
    padding: 10px;
    font-size: 20px;
    margin: 2px;
    border-radius: 10px;
  }

  button {
    width: 100px;
    height: 50px;
    margin-top: 20px;
    padding: 15px;
    border-radius: 25px;
    background-color: red;
    color: white;
    font-weight: 700;
    font-size: 15px;
    transition: all 0.2s;
  }

  button:hover {
    font-size: 18px;
    transition: all 0.2s;
    background-color: white;
    color: red;
  }
`;
