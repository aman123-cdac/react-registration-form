import React, { useRef } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import "./css/register.css";
function App() {

  const listRef = useRef();

  return (
    <div>
      <h2 className="dv_app">User Registration</h2>
      <UserForm refresh={() => listRef.current.loadUsers()} />
      <UserList ref={listRef} />
    </div>
  );
}

export default App;
