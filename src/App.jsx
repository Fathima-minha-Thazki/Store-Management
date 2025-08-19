import React, {useState, useEffect} from "react";
import supabase from "./CreateClient.jsx";
import "./App.css";

const App = () => {

  const [users, setUsers] = useState([]);
  const [user, setUser] = useState({
    name: "",
    age: ""
  });
  const [user2, setUser2] = useState({
    name: "",
    age: ""
  });

  console.log("Users:", user);

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    const { data } = await supabase
      .from("users")
      .select("*")
      setUsers(data)

  }


  function handleChange(event) {
    setUser(prevFormData => {
      return {...prevFormData,
        [event.target.name]: event.target.value
      }
    });
  }
  

  function handleChange2(event) {
    setUser2(prevFormData => {
      return {...prevFormData,
        [event.target.name]: event.target.value
      }
    });
  }
  

  async function createUser(e) {
    e.preventDefault();
    const { data, error } = await supabase
      .from("users")
      .insert({ name: user.name, age: user.age});

      fetchUsers(); // ✅ refetch users after insertion 
  
   if (error) {
    console.error("Error inserting user:", error);
  } else {
    setUsers([...users, ...data]); // ✅ update table immediately
    setUser({ name: "", age: "" }); // ✅ reset form
  }
  }
  
  async function deleteUser(userId) {
    const { error } = await supabase
      .from("users")
      .delete()
      .eq("id", userId);

      fetchUsers(); // ✅ refetch users after deletion

    if (error) {
      console.error("Error deleting user:", error);
    } else {
      setUsers(users.filter(user => user.id !== userId)); // ✅ update table immediately
    }
  }

 function displayUser(userId) {
  const selectedUser = users.find(u => u.id === userId);
  if (selectedUser) {
    setUser2({
      id: selectedUser.id,   // ✅ keep the id for update
      name: selectedUser.name,
      age: selectedUser.age
    });
  }
}



// UPDATE USER
  async function updateUser(e) {
  e.preventDefault();
  const { error } = await supabase
    .from("users")
    .update({ name: user2.name, age: user2.age })
    .eq("id", user2.id);

  if (error) {
    console.error("Error updating user:", error);
  } else {
    await fetchUsers(); // ✅ refresh after success
    setUser2({ id: null, name: "", age: "" }); // ✅ reset edit form
  }
}



  return (
    <div>

<form onSubmit={createUser}>
  <input
   type="text" 
   placeholder="Name"  
   name="name" 
   onChange={handleChange} />

  <input 
  type="number" 
  placeholder="Age" 
  name="age" 
  onChange={handleChange} />
  
  <button type="submit">Add User</button>
</form>


<form onSubmit={updateUser}>
  <input
   type="text" 
   name="name" 
   onChange={handleChange2}
   value={user2.name} />

  <input 
  type="number" 
  name="age" 
  onChange={handleChange2}
  value={user2.age} />
  
  <button type="submit">Save Changes</button>
</form>


      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>
          <tbody>
            {
              users.map(user => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.age}</td>
                  <td>
                    <button onClick={() => deleteUser(user.id)}>Delete</button>
                    <button onClick={() => displayUser(user.id)}>Edit</button>   
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
  );
};
export default App;

