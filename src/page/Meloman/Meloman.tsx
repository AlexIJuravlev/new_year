import { useState } from "react";
import styled from "styled-components";

interface MelomanInterface {
  className?: string;
}

interface VideoItem {
  id: number;
  name: string;
  src: string;
}

const videoData: VideoItem[] = [
  { id: 1, name: "Царица", src: "../../../public/video/Попса для девочек.mp4" },
  { id: 2, name: "Да?", src: "../../../public/video/Молодёжь.mp4" },
  { id: 3, name: "Районы-кварталы", src: "../../../public/video/Рок.mp4" },
  {
    id: 4,
    name: "Восточные сказки",
    src: "../../../public/video/Хиты 00-х.mp4",
  },
  { id: 5, name: "Крошка моя", src: "../../../public/video/Хиты 90-х.mp4" },
];

const MelomanContainer = ({ className }: MelomanInterface) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const media = videoData[currentIndex] || videoData[0];

  console.log(media);
  

  const nextMedia = () => {
    setCurrentIndex((prevIndex) => {
        if(prevIndex === videoData.length - 1){
            return 0
        }
        return prevIndex + 1
    });
  };

  const backMedia = () => {
    setCurrentIndex((prevIndex) => {
        if(prevIndex === 0){
            return videoData.length - 1
        } 
        return prevIndex - 1
    });
  };

  return (
    <div className={className}>
      <div>
        <h2 className="name">{media.name}</h2>
        <div className="media">
          <button onClick={backMedia}>Назад</button>
          <video key={media.id} width="800px" height="600px" controls src={media.src}></video>
          <button onClick={nextMedia}>Вперед</button>
        </div>
      </div>
    </div>
  );
};

export const Meloman = styled(MelomanContainer)`
  .name {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32px;
    margin-bottom: 0;
  }

  .media {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  button {
    width: 100px;
    margin: 20px;
    background-color: green;
    color: white;
    padding: 10px;
    border-radius: 25px;
    font-style: italic;
    transition: 0.2s;
  }

  button:hover {
    background-color: red;
    transition: 0.2s;
    box-shadow: 5px 5px 5px 1px green;
  }
`;
