import React from "react";
import { RiGitRepositoryLine } from "react-icons/ri";
import { FiUsers } from "react-icons/fi";
import { useCopy } from "../../lib/useCopy";

const UserStats = ({ user }) => {
    const t = useCopy();
    return (
        <p className='text-center'>
            {t.reposStats} - <RiGitRepositoryLine className='inline-block' /> {user.public_repos} / <FiUsers className='inline-block' /> {user.followers}
        </p>
    )
}

export default UserStats;