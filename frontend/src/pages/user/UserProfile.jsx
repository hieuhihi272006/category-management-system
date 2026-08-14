import MenuProfile from "../../components/user/MenuProfile";
import { getProfile } from "../../services/userService";
import { Outlet } from "react-router-dom";
import { useState, useEffect } from "react";
export default function UserProfile() {
  const [userInformation, setInformation] = useState({});

  useEffect(() => {
    const request = async () => {
      const data = await getProfile();
      if (data) {
        setInformation(data);
        console.log(data);
      }
    };
    request();
  }, []);

  return (
    <>
      <div className="d-flex">
        <MenuProfile context={userInformation} />
        <main className="w-75">
          <Outlet context={[userInformation, setInformation]} />
        </main>
      </div>
    </>
  );
}
