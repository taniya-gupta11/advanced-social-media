import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get("http://localhost:5000/api/users/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProfile();
  }, []);

  if (!user) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <h1>Profile Page</h1>

      <h3>Name: {user.name}</h3>
      <h3>Email: {user.email}</h3>

      <h2>User Posts</h2>

      {user.posts && user.posts.map((post) => (
        <div key={post._id}>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  );
}

export default Profile;