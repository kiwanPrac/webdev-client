import Connection from "./Connection";
import Todos from "./Todos";
import Users from "./Users";

export default function Lab6() {
  return (
    <div id="wd-lab6">
      <h1>Lab 6</h1>
      <h2>Programming MongoDB with Mongoose</h2>
      <Connection />
      <hr />
      <Todos />
      <hr />
      <Users />
    </div>
  );
}