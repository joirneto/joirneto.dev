import React from "react";

const Repo = ({ repo }) => {
  return (
    <div className="border border-line p-4 hover:border-orange">
      <h3 className="font-display text-lg">
        <a href={"https://github.com/" + repo.full_name} className="hover:text-orange">
          {repo.full_name.replace("joirneto/", "")}
        </a>
      </h3>
      <p className="mt-2 font-mono text-xs uppercase tracking-wider text-mute">
        {repo.language}
      </p>
    </div>
  );
};

export default Repo;
