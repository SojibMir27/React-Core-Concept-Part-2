import Counter from "./Counter";
import Batsman from "./Batsman";
import Users from "./Users";
import Friends from "./Friends";
import Posts from "./Posts";
import Players from './Players'

import { Suspense } from "react";
import "./App.css";

// const fetchUsers = fetch("https://jsonplaceholder.typicode.com/users").then(
//   (res) => res.json()
// );

// const fetchFriends = async () => {
//   const res = await fetch("https://jsonplaceholder.typicode.com/users");
//   return res.json();
// };

// const fetchPosts = async () => {
//   const res = await fetch("https://jsonplaceholder.typicode.com/posts");
//   return res.json();
// };

function App() {
  // const friendsPromise = fetchFriends();
  // const postPromise = fetchPosts();

  function handleClick() {
    alert("Button clicked");
  }

  const handleClick3 = () => {
    alert("button 3 clicked");
  };

  const handleClick5 = (num) => {
    const newNum = num + 5;
    alert(newNum);
  };

  return (
    <>
      <h3>Vite + React</h3>
    <Players></Players>
      {/* <Suspense fallback={<h4>Post are coming.......</h4>}>
        <Posts postPromise = {postPromise}></Posts>
      </Suspense>
      ; */}
      {/* <Suspense fallback={<h3>Friends are coming for treat...</h3>}>
        <Friends friendsPromise={friendsPromise}></Friends>
      </Suspense> */}
      {/* <Suspense fallback={<h3>Loading...</h3>}>
        <Users fetchUsers={fetchUsers}></Users>
      </Suspense> */}
      <br />
      <Batsman></Batsman>
      <br />
      <Counter></Counter>
      <br />
      <br />
      <button onClick={handleClick}>Click Me</button>
      <button
        onClick={function handleClick2() {
          alert("i am clicked button 2");
        }}
      >
        Click Me 2{" "}
      </button>
      <button onClick={handleClick3}>Click Me 3</button>
      <button onClick={() => alert("button 4 clicked")}>Click Me 4</button>
      <button onClick={() => handleClick5(55)}>Click Me 5</button>
    </>
  );
}

export default App;
