import React, { useEffect } from "react";
import { MoveLeft, MoveRight } from "lucide-react";
import { useState } from "react";
import { Navigate } from "react-dom";
const avatarURL = [
  {
    type: "girl",
    url: "https://img.freepik.com/free-vector/woman-floral-traditional-costume_1308-176159.jpg",
    key: 0,
  },
  {
    type: "boy",
    url: "https://img.freepik.com/free-vector/smiling-young-man-illustration_1308-174669.jpg?t=st=1768690006~exp=1768693606~hmac=1ef7de04ca409bc98cdbf91509f38054660f3f152c60418f267e568ed31bd70e&w=1480",
    key: 1,
  },
];

function SelectAvatar() {
  const avatarData = avatarURL;
  const [avatarImage, setAvatarImage] = useState("girl");
  const [heading, setheading] = useState("Choose your Avatar");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setName(e.target.value);
  }

  function leftArrow(e) {
    if (avatarImage == "boy") {
      setAvatarImage("girl");
    }
  }

  function rightArrow(e) {
    if (avatarImage == "girl") {
      setAvatarImage("boy");
    }
  }

  function handleSelectButton() {
    if (name.trim().length === 0) {
      setHeading("Enter your name");
      return;
    }

    const selectedAvatar =
      avatarImage === "girl" ? avatarURL[0].url : avatarURL[1].url;

    localStorage.setItem("vocab-app-user", selectedAvatar);
    localStorage.setItem("name", name);

    setSubmitted(true); // 🚀 trigger navigation
  }

  if (submitted) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="h-screen w-full bg-black overflow-auto text-white flex justify-center items-center flex-col">
      <h1 className="mb-10 text-lg">{heading}</h1>
      <div className="flex gap-6 ">
        <button
          style={avatarImage == "girl" ? { opacity: 0.5 } : { opacity: 1 }}
          className="h-10 bg-green-500 px-4 py-2 rounded-l-full active:scale-95 self-center"
          onClick={leftArrow}
        >
          <MoveLeft />
        </button>
        <div className="w-40 h-40 rounded-full">
          {avatarImage == "girl" ? (
            <img
              src={avatarData[0].url}
              alt=""
              srcset=""
              className="object-cover object-center w-40 h-40 rounded-full"
            />
          ) : (
            <img
              src={avatarData[1].url}
              alt=""
              srcset=""
              className="object-cover w-40 h-40 rounded-full"
            />
          )}
        </div>
        <button
          style={avatarImage == "girl" ? { opacity: 1 } : { opacity: 0.5 }}
          className="h-10 bg-green-500 px-4 py-2 rounded-r-full active:scale-95 self-center"
          onClick={rightArrow}
        >
          <MoveRight />
        </button>
      </div>
      <div className="flex flex-col justify-center mt-10">
        <form action="">
          <input
            type="text"
            placeholder="Name"
            className="text-center outline-0"
            onChange={handleChange}
            value={name}
          />
        </form>
        <button
          className="h-10 bg-green-500 px-8 py-2 mt-10 rounded-full"
          onClick={handleSelectButton}
        >
          Select
        </button>
      </div>
    </div>
  );
}

export default SelectAvatar;
