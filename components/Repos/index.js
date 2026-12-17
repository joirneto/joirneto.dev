import React from "react";
import Section from "../Section";
import Repo from "./Repo";
import UserStats from "./UserStats";
import { useCopy } from "../../lib/useCopy";

const Repos = ({ repos, user }) => {
  const t = useCopy();
  return (
    <Section title={t.reposTitle}>
      <UserStats user={user} />
      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {repos.map((repo) => (
          <Repo key={repo.id} repo={repo} />
        ))}
      </div>
    </Section>
  );
};

export default Repos;
