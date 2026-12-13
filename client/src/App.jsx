  import StatsCard from "./components/StatsCard";
  import Sidebar from "./components/Sidebar";
  import Member from "./components/MemberCard";
  import { useState } from "react";
  import "./App.css";


  const newMember = {
      id: 4,
      name: "New Member",
      contribution: "10,000"
    };
  const initialMembers = [
    {
      id : 1,
      name: "Rahul Sharma",
      contribution: "10,000"
    },
    {
      id:2,
      name: "Laxmi Sharma",
      contribution: "10,000"
    },
    {
      id:3,
      name: "Manju Sharma",
      contribution: "10,000"
    }
  ];

  function App() {

    const [members, setMembers] = useState(initialMembers);
          function addMember() {
            setMembers([...members, newMember])
          }
    return (
      
      <div className="app-container">

        

        <Sidebar />

        <main className="main-content">
          <div>
            <h1>Member Counter</h1>
            <h2>{members.length}</h2>

            <button onClick={addMember}>
               Add Member
            </button>
          </div>

          <h1>Dashboard</h1>
          <p>Welcome to your committee management system.</p>
          <StatsCard 
              title="Total Members" 
              value="18"
          />

          <StatsCard
              title="Monthly Collection"
              value="₹1,80,000"
          />

          {members.map(function(member) {
              return (
                <Member
                  key={member.id}
                  name={member.name}
                  contribution={member.contribution}
                />
              );
          })}

          

          

        </main>

      </div>
    );

  }

  export default App;
