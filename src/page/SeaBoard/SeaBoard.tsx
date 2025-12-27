import { useState } from "react";
import styled from "styled-components";

interface SeaBoardInterface {
  className?: string;
}

const SeaBoardContainer = ({ className }: SeaBoardInterface) => {
  const [open, setOpen] = useState<boolean[][]>(
    Array(15)
      .fill(null)
      .map(() => Array(15).fill(false))
  );

  const zigzagField = [
    [" ", " ", " ", " ", "н", "т", "е", "й", "н", "е", " ", " ", " ", " ", " "], // 0
    [" ", " ", " ", " ", "о", " ", " ", " ", " ", "р", " ", " ", " ", " ", " "], // 1
    [" ", " ", " ", " ", "к", " ", "к", "а", " ", " ", " ", " ", " ", " ", " "], // 2
    [" ", " ", " ", " ", " ", " ", " ", "л", " ", " ", " ", " ", " ", " ", " "], // 3
    ["о", "г", " ", " ", " ", " ", " ", "е", " ", " ", " ", " ", " ", " ", " "], // 4
    [" ", "н", " ", " ", " ", " ", " ", "н", " ", " ", "м", "а", " ", " ", " "], // 5
    [" ", "и", " ", "х", " ", " ", " ", "д", "а", " ", " ", "г", " ", " ", " "], // 6
    [" ", " ", " ", "л", " ", " ", " ", " ", "р", "ь", " ", "н", " ", " ", " "], // 7
    [" ", " ", " ", "о", " ", " ", " ", " ", " ", " ", " ", "и", "т", " ", " "], // 8
    [" ", " ", " ", "п", "у", " ", " ", " ", " ", " ", " ", " ", " ", " ", " "], // 9
    [" ", " ", " ", " ", "ш", " ", " ", " ", " ", " ", " ", " ", " ", " ", " "], // 10
    [" ", " ", " ", " ", "к", " ", " ", " ", " ", " ", " ", " ", " ", " ", " "], // 11
    [" ", " ", " ", " ", "а", " ", " ", "д", "о", "с", "к", "а", " ", " ", " "], // 12
    [" ", " ", " ", " ", " ", " ", " ", " ", " ", " ", " ", " ", " ", " ", " "], // 13
    [" ", " ", " ", " ", " ", " ", " ", " ", " ", " ", " ", " ", " ", " ", " "], // 14
  ];

  const words = [
    {
      name: "контейнер",
      positions: [
        [2, 4],
        [1, 4],
        [0, 4],
        [0, 5],
        [0, 6],
        [0, 7],
        [0, 8],
        [0, 9],
        [1, 9],
      ],
    },
    {
      name: "огни",
      positions: [
        [4, 0],
        [4, 1],
        [5, 1],
        [6, 1],
      ],
    },
    {
      name: "календарь",
      positions: [
        [2, 6],
        [2, 7],
        [3, 7],
        [4, 7],
        [5, 7],
        [6, 7],
        [6, 8],
        [7, 8],
        [7, 9],
      ],
    },
    {
      name: "хлопушка",
      positions: [
        [6, 3],
        [7, 3],
        [8, 3],
        [9, 3],
        [9, 4],
        [10, 4],
        [11, 4],
        [12, 4],
      ],
    },
    {
      name: "доска",
      positions: [
        [12, 7],
        [12, 8],
        [12, 9],
        [12, 10],
        [12, 11],
      ],
    },
    {
      name: "магнит",
      positions: [
        [5, 10],
        [5, 11],
        [6, 11],
        [7, 11],
        [8, 11],
        [8, 12],
      ],
    },
  ];

  const boardString = [
    "А",
    "Б",
    "В",
    "Г",
    "Д",
    "Е",
    "Ж",
    "З",
    "И",
    "К",
    "Л",
    "М",
    "Н",
    "О",
    "П",
  ];

  const openLetter = (rowIndex: number, cellIndex: number) => {
    setOpen((prev) => {
      const newOpen = [...prev];
      newOpen[rowIndex] = [...newOpen[rowIndex]];
      newOpen[rowIndex][cellIndex] = !newOpen[rowIndex][cellIndex];
      return newOpen;
    });
  };

  const checkWord = (wordPosition: number[][]) => {
    return wordPosition.every(([row, col]) => open[row][col]);
  };

  const openAroundWord = (wordPosition: number[][]) => {
    setOpen((prev) => {
      const newOpened = prev.map((row) => [...row]);

      wordPosition.forEach(([row, col]) => {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const newRow = row + dr;
            const newCol = col + dc;

            if (newRow >= 0 && newRow < 15 && newCol >= 0 && newCol < 15) {
              if (zigzagField[newRow][newCol] === " ") {
                newOpened[newRow][newCol] = true;
              }
            }
          }
        }
      });

      return newOpened;
    });
  };

  const handleClick = (rowIndex: number, cellIndex: number) => {
    openLetter(rowIndex, cellIndex);

    words.forEach((word) => {
      if (checkWord(word.positions)) {
        openAroundWord(word.positions);
      }
    });
  };

  return (
    <div className={className}>
      <div className="board-string">
        {boardString.map((letter, rowIndex) => (
          <div key={rowIndex} className="letter">
            {letter}
          </div>
        ))}
      </div>

      {zigzagField.map((row, rowIndex) => (
        <div key={rowIndex} className="board-row">
          <div className="board-number">{rowIndex + 1}</div>
          {row.map((cell, cellIndex) => {
            const isOpen = open[rowIndex][cellIndex];

            return (
              <button
                key={cellIndex}
                className={`board-cell ${isOpen ? "open" : ""}`}
                onClick={() => handleClick(rowIndex, cellIndex)}
              >
                {isOpen ? (cell === " " ? "\u00A0" : cell) : ""}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export const SeaBoard = styled(SeaBoardContainer)`
  display: flex;
  flex-direction: column;

  .board-string {
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #eee8e8;
  }

  .letter {
    margin: 0 8px 10px 15px;
    font-weight: 700;
    font-size: 23px;
  }

  .letter:first-child {
    margin-left: 45px;
  }

  .board-row {
    display: flex;
  }

  .board-cell {
    background-color: black;
    text-transform: uppercase;
    width: 40px;
    height: 40px;
    padding: 10px;
    border: 1px solid white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    font-weight: bold;

    &.open {
      background-color: white;
      border: 1px solid black;
    }
  }

  .board-cell:hover {
    border: 3px solid red;
  }

  .board-number {
    margin-right: 25px;
    width: 10px;
    display: flex;
    align-items: center;
    font-weight: 700;
    font-size: 20px;
  }
`;
