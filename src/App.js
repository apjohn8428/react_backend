import { useEffect, useState } from 'react';
import './App.css';
import axios from 'axios';

function App() {
  const[members, setMembers] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/api/members/list")
      .then((res) => {
        console.log(res.data);
        setMembers(res.data); //spring boot
      })
      .catch((err) => {
        console.log(err);
      })
  },[]);

  return (
    <div className="App">
      <h1>회원 목록</h1>
      <table border="1" >
        <thead>
          <tr>
            <th>번호</th>
            <th>이름</th>
            <th>이메일</th>
            <th>나이</th>
          </tr>
        </thead>
        <tbody>
          {members.map((member) => (
            <tr key={member.id}>
              <td>{member.id}</td>
              <td>{member.name}</td>
              <td>{member.email}</td>
              <td>{member.age}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
