import React from "react";
import Repo from "./Repo";
import UserStats from "./UserStats";
import { useCopy } from "../../lib/useCopy";
const Repos = ({repos, user}) => {
    const t = useCopy();
    return (
        <div>
            <h3 className='text-orange lg:text-4xl text-3xl text-center font-bold uppercase mt-10'>{t.reposTitle}</h3>
            <UserStats user={user} />
            <div className='lg:grid lg:grid-cols-3 lg:gap-2 lg:my-6'>
                {repos.map(repo => {
                    return (
                        <Repo key={repo.id} repo={repo}/>
                    )
                })}
            </div>
        </div>
    )
}

export default Repos;