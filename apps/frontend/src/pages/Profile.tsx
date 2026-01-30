import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router";

type Params = { username?: string };

const Profile: React.FC = () => {
    const { username } = useParams<Params>();
    const navigate = useNavigate();

    useEffect(() => {
        if (!username) {
            navigate('/profile/defaultUser');
        }
    }, [username, navigate]);

    return (
        <div>
            <h1>Profile</h1>
            <p>Username : {username}</p>
        </div>
    );
};

export default Profile;