import React, { useEffect, useState } from "react";
import { replaceHeadingStarts, checkHeading } from "../helper";

const Answers = ({ ans }) => {
  const [heading, setHeading] = useState(false);
  const [answer, setAnswer] = useState(ans);

  useEffect(() => {
    if (checkHeading(ans)) {
      setHeading(true);
      setAnswer(replaceHeadingStarts(ans));
    }
  }, [ans]); // ✅ Add ans as dependency

  return (
    <>
      {heading ? (
        <span className="pt-2 text-xl font-bold block text-blue-400">
          {answer}
        </span>
      ) : (
        <span className="pl-5 text-sm">{answer}</span>
      )}
    </>
  );
};

export default Answers;
